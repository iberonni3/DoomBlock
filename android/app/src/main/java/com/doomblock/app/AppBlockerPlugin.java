package com.doomblock.app;

import android.app.usage.UsageStats;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.util.Base64;
import android.util.Log;
import android.app.admin.DevicePolicyManager;
import android.content.ComponentName;
import android.content.SharedPreferences;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@CapacitorPlugin(name = "AppBlocker")
public class AppBlockerPlugin extends Plugin {
    
    private static final String TAG = "AppBlockerPlugin";
    private static final String PREF_NAME = "DoomBlockPrefs";
    private static final String BLOCKED_APPS_KEY = "blocked_apps";

    @PluginMethod
    public void getInstalledApps(PluginCall call) {
        try {
            PackageManager pm = getContext().getPackageManager();
            List<PackageInfo> packages = pm.getInstalledPackages(PackageManager.GET_META_DATA);
            
            JSArray appsArray = new JSArray();
            
            for (PackageInfo packageInfo : packages) {
                try {
                    ApplicationInfo appInfo = packageInfo.applicationInfo;
                    
                    // Skip system apps unless they're user-facing
                    boolean isSystemApp = (appInfo.flags & ApplicationInfo.FLAG_SYSTEM) != 0;
                    
                    // Get app icon as base64
                    String iconBase64 = getAppIconAsBase64(pm, packageInfo.packageName);
                    
                    JSObject appObj = new JSObject();
                    appObj.put("packageName", packageInfo.packageName);
                    appObj.put("appName", appInfo.loadLabel(pm).toString());
                    appObj.put("icon", iconBase64);
                    appObj.put("category", getAppCategory(appInfo));
                    appObj.put("isSystemApp", isSystemApp);
                    
                    appsArray.put(appObj);
                } catch (Exception e) {
                    Log.e(TAG, "Error processing app: " + packageInfo.packageName, e);
                }
            }
            
            JSObject result = new JSObject();
            result.put("apps", appsArray);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error getting installed apps", e);
            call.reject("Error getting installed apps: " + e.getMessage());
        }
    }

    @PluginMethod
    public void blockApps(PluginCall call) {
        try {
            JSArray packageNames = call.getArray("packageNames");
            if (packageNames == null) {
                call.reject("Package names array is required");
                return;
            }
            
            SharedPreferences prefs = getContext().getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
            Set<String> blockedApps = prefs.getStringSet(BLOCKED_APPS_KEY, new HashSet<>());
            Set<String> updatedBlockedApps = new HashSet<>(blockedApps);
            
            for (int i = 0; i < packageNames.length(); i++) {
                String packageName = packageNames.getString(i);
                updatedBlockedApps.add(packageName);
            }
            
            prefs.edit().putStringSet(BLOCKED_APPS_KEY, updatedBlockedApps).apply();
            
            // Notify the blocking service of changes
            Intent serviceIntent = new Intent(getContext(), AppBlockingService.class);
            serviceIntent.setAction("UPDATE_BLOCKED_APPS");
            getContext().startForegroundService(serviceIntent);
            
            JSObject result = new JSObject();
            result.put("success", true);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error blocking apps", e);
            call.reject("Error blocking apps: " + e.getMessage());
        }
    }

    @PluginMethod
    public void unblockApps(PluginCall call) {
        try {
            JSArray packageNames = call.getArray("packageNames");
            if (packageNames == null) {
                call.reject("Package names array is required");
                return;
            }
            
            SharedPreferences prefs = getContext().getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
            Set<String> blockedApps = prefs.getStringSet(BLOCKED_APPS_KEY, new HashSet<>());
            Set<String> updatedBlockedApps = new HashSet<>(blockedApps);
            
            for (int i = 0; i < packageNames.length(); i++) {
                String packageName = packageNames.getString(i);
                updatedBlockedApps.remove(packageName);
            }
            
            prefs.edit().putStringSet(BLOCKED_APPS_KEY, updatedBlockedApps).apply();
            
            // Notify the blocking service of changes
            Intent serviceIntent = new Intent(getContext(), AppBlockingService.class);
            serviceIntent.setAction("UPDATE_BLOCKED_APPS");
            getContext().startForegroundService(serviceIntent);
            
            JSObject result = new JSObject();
            result.put("success", true);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error unblocking apps", e);
            call.reject("Error unblocking apps: " + e.getMessage());
        }
    }

    @PluginMethod
    public void getBlockedApps(PluginCall call) {
        try {
            SharedPreferences prefs = getContext().getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
            Set<String> blockedApps = prefs.getStringSet(BLOCKED_APPS_KEY, new HashSet<>());
            
            JSArray packageNames = new JSArray();
            for (String packageName : blockedApps) {
                packageNames.put(packageName);
            }
            
            JSObject result = new JSObject();
            result.put("packageNames", packageNames);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error getting blocked apps", e);
            call.reject("Error getting blocked apps: " + e.getMessage());
        }
    }

    @PluginMethod
    public void getUsageStats(PluginCall call) {
        try {
            int days = call.getInt("days", 7);
            
            if (!hasUsageStatsPermission()) {
                call.reject("Usage stats permission not granted");
                return;
            }
            
            UsageStatsManager usageStatsManager = (UsageStatsManager) getContext()
                .getSystemService(Context.USAGE_STATS_SERVICE);
            
            Calendar calendar = Calendar.getInstance();
            long endTime = calendar.getTimeInMillis();
            calendar.add(Calendar.DAY_OF_YEAR, -days);
            long startTime = calendar.getTimeInMillis();
            
            Map<String, UsageStats> usageStatsMap = usageStatsManager
                .queryAndAggregateUsageStats(UsageStatsManager.INTERVAL_DAILY, startTime, endTime);
            
            JSArray statsArray = new JSArray();
            PackageManager pm = getContext().getPackageManager();
            
            for (UsageStats stats : usageStatsMap.values()) {
                if (stats.getTotalTimeInForeground() > 0) {
                    try {
                        ApplicationInfo appInfo = pm.getApplicationInfo(stats.getPackageName(), 0);
                        String appName = appInfo.loadLabel(pm).toString();
                        
                        JSObject statObj = new JSObject();
                        statObj.put("packageName", stats.getPackageName());
                        statObj.put("appName", appName);
                        statObj.put("totalTimeInForeground", stats.getTotalTimeInForeground());
                        statObj.put("lastTimeUsed", stats.getLastTimeUsed());
                        statObj.put("timesLaunched", stats.getFirstTimeStamp()); // Approximation
                        
                        statsArray.put(statObj);
                    } catch (PackageManager.NameNotFoundException e) {
                        // Skip apps that are no longer installed
                    }
                }
            }
            
            JSObject result = new JSObject();
            result.put("stats", statsArray);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error getting usage stats", e);
            call.reject("Error getting usage stats: " + e.getMessage());
        }
    }

    @PluginMethod
    public void requestPermissions(PluginCall call) {
        try {
            boolean allGranted = true;
            
            // Check and request usage stats permission
            if (!hasUsageStatsPermission()) {
                Intent intent = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
                getActivity().startActivity(intent);
                allGranted = false;
            }
            
            // Check and request system alert window permission
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                if (!Settings.canDrawOverlays(getContext())) {
                    Intent intent = new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                        Uri.parse("package:" + getContext().getPackageName()));
                    getActivity().startActivity(intent);
                    allGranted = false;
                }
            }
            
            // Request device admin permission
            DevicePolicyManager devicePolicyManager = (DevicePolicyManager) 
                getContext().getSystemService(Context.DEVICE_POLICY_SERVICE);
            ComponentName adminComponent = new ComponentName(getContext(), DeviceAdminReceiver.class);
            
            if (!devicePolicyManager.isAdminActive(adminComponent)) {
                Intent intent = new Intent(DevicePolicyManager.ACTION_ADD_DEVICE_ADMIN);
                intent.putExtra(DevicePolicyManager.EXTRA_DEVICE_ADMIN, adminComponent);
                intent.putExtra(DevicePolicyManager.EXTRA_ADD_EXPLANATION, 
                    "DoomBlock needs device admin access to effectively block apps");
                getActivity().startActivity(intent);
                allGranted = false;
            }
            
            // Request accessibility service permission
            Intent accessibilityIntent = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
            getActivity().startActivity(accessibilityIntent);
            
            JSObject result = new JSObject();
            result.put("granted", allGranted);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error requesting permissions", e);
            call.reject("Error requesting permissions: " + e.getMessage());
        }
    }

    @PluginMethod
    public void checkPermissions(PluginCall call) {
        try {
            DevicePolicyManager devicePolicyManager = (DevicePolicyManager) 
                getContext().getSystemService(Context.DEVICE_POLICY_SERVICE);
            ComponentName adminComponent = new ComponentName(getContext(), DeviceAdminReceiver.class);
            
            JSObject result = new JSObject();
            result.put("deviceAdmin", devicePolicyManager.isAdminActive(adminComponent));
            result.put("usageStats", hasUsageStatsPermission());
            result.put("accessibility", isAccessibilityServiceEnabled());
            
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error checking permissions", e);
            call.reject("Error checking permissions: " + e.getMessage());
        }
    }

    @PluginMethod
    public void startBlockingService(PluginCall call) {
        try {
            Intent serviceIntent = new Intent(getContext(), AppBlockingService.class);
            serviceIntent.setAction("START_BLOCKING");
            getContext().startForegroundService(serviceIntent);
            
            JSObject result = new JSObject();
            result.put("success", true);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error starting blocking service", e);
            call.reject("Error starting blocking service: " + e.getMessage());
        }
    }

    @PluginMethod
    public void stopBlockingService(PluginCall call) {
        try {
            Intent serviceIntent = new Intent(getContext(), AppBlockingService.class);
            getContext().stopService(serviceIntent);
            
            JSObject result = new JSObject();
            result.put("success", true);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error stopping blocking service", e);
            call.reject("Error stopping blocking service: " + e.getMessage());
        }
    }

    @PluginMethod
    public void enableUninstallProtection(PluginCall call) {
        try {
            // Check if device admin is active first
            if (!DeviceAdminReceiver.isUninstallProtected(getContext())) {
                call.reject("Device admin must be enabled first for uninstall protection");
                return;
            }
            
            // Enable uninstall protection service
            UninstallProtectionService.enableProtection(getContext());
            
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "Uninstall protection enabled. DoomBlock cannot be uninstalled while device admin is active.");
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error enabling uninstall protection", e);
            call.reject("Error enabling uninstall protection: " + e.getMessage());
        }
    }

    @PluginMethod
    public void checkUninstallProtection(PluginCall call) {
        try {
            boolean deviceAdminActive = DeviceAdminReceiver.isUninstallProtected(getContext());
            boolean protectionServiceActive = UninstallProtectionService.isProtectionEnabled(getContext());
            
            JSObject result = new JSObject();
            result.put("deviceAdminProtection", deviceAdminActive);
            result.put("serviceProtection", protectionServiceActive);
            result.put("isFullyProtected", deviceAdminActive && protectionServiceActive);
            
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error checking uninstall protection", e);
            call.reject("Error checking uninstall protection: " + e.getMessage());
        }
    }

    @PluginMethod
    public void getUninstallAttempts(PluginCall call) {
        try {
            SharedPreferences prefs = getContext().getSharedPreferences("DoomBlockPrefs", Context.MODE_PRIVATE);
            int attempts = prefs.getInt("uninstall_attempts", 0);
            long lastAttempt = prefs.getLong("last_uninstall_attempt", 0);
            
            JSObject result = new JSObject();
            result.put("totalAttempts", attempts);
            result.put("lastAttemptTimestamp", lastAttempt);
            
            if (lastAttempt > 0) {
                result.put("lastAttemptDate", new java.util.Date(lastAttempt).toString());
            }
            
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Error getting uninstall attempts", e);
            call.reject("Error getting uninstall attempts: " + e.getMessage());
        }
    }

    // Helper methods
    
    private boolean hasUsageStatsPermission() {
        UsageStatsManager usageStatsManager = (UsageStatsManager) getContext()
            .getSystemService(Context.USAGE_STATS_SERVICE);
        
        Calendar calendar = Calendar.getInstance();
        long endTime = calendar.getTimeInMillis();
        calendar.add(Calendar.MINUTE, -1);
        long startTime = calendar.getTimeInMillis();
        
        Map<String, UsageStats> usageStatsMap = usageStatsManager
            .queryAndAggregateUsageStats(UsageStatsManager.INTERVAL_DAILY, startTime, endTime);
        
        return usageStatsMap != null && !usageStatsMap.isEmpty();
    }
    
    private boolean isAccessibilityServiceEnabled() {
        String enabledServices = Settings.Secure.getString(
            getContext().getContentResolver(),
            Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
        );
        
        if (enabledServices != null) {
            String expectedServiceName = getContext().getPackageName() + 
                "/com.doomblock.app.AppBlockingAccessibilityService";
            return enabledServices.contains(expectedServiceName);
        }
        
        return false;
    }
    
    private String getAppIconAsBase64(PackageManager pm, String packageName) {
        try {
            Drawable icon = pm.getApplicationIcon(packageName);
            Bitmap bitmap = getBitmapFromDrawable(icon);
            ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
            bitmap.compress(Bitmap.CompressFormat.PNG, 100, byteArrayOutputStream);
            byte[] byteArray = byteArrayOutputStream.toByteArray();
            return Base64.encodeToString(byteArray, Base64.DEFAULT);
        } catch (Exception e) {
            Log.e(TAG, "Error getting app icon", e);
            return "";
        }
    }
    
    private Bitmap getBitmapFromDrawable(Drawable drawable) {
        Bitmap bitmap = Bitmap.createBitmap(drawable.getIntrinsicWidth(),
            drawable.getIntrinsicHeight(), Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bitmap);
        drawable.setBounds(0, 0, canvas.getWidth(), canvas.getHeight());
        drawable.draw(canvas);
        return bitmap;
    }
    
    private String getAppCategory(ApplicationInfo appInfo) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            int category = appInfo.category;
            switch (category) {
                case ApplicationInfo.CATEGORY_GAME:
                    return "Game";
                case ApplicationInfo.CATEGORY_SOCIAL:
                    return "Social";
                case ApplicationInfo.CATEGORY_PRODUCTIVITY:
                    return "Productivity";
                case ApplicationInfo.CATEGORY_AUDIO:
                    return "Music & Audio";
                case ApplicationInfo.CATEGORY_VIDEO:
                    return "Video";
                case ApplicationInfo.CATEGORY_IMAGE:
                    return "Photography";
                case ApplicationInfo.CATEGORY_NEWS:
                    return "News & Magazines";
                case ApplicationInfo.CATEGORY_MAPS:
                    return "Maps & Navigation";
                default:
                    return "Other";
            }
        }
        return "Other";
    }
}