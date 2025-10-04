package com.doomblock.app;

import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.IBinder;
import android.util.Log;
import android.widget.Toast;
import android.app.admin.DevicePolicyManager;
import android.content.ComponentName;
import android.provider.Settings;
import android.net.Uri;
import android.content.SharedPreferences;

public class UninstallProtectionService extends Service {
    
    private static final String TAG = "UninstallProtection";
    private static final String PREF_NAME = "DoomBlockPrefs";
    private static final String PROTECTION_ENABLED_KEY = "protection_enabled";
    
    private BroadcastReceiver uninstallReceiver;
    private BroadcastReceiver packageReceiver;
    
    @Override
    public void onCreate() {
        super.onCreate();
        Log.d(TAG, "UninstallProtectionService created");
        
        setupUninstallProtection();
        registerPackageMonitoring();
    }
    
    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        Log.d(TAG, "UninstallProtectionService started");
        return START_STICKY; // Restart if killed
    }
    
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
    
    @Override
    public void onDestroy() {
        super.onDestroy();
        Log.d(TAG, "UninstallProtectionService destroyed");
        
        if (uninstallReceiver != null) {
            unregisterReceiver(uninstallReceiver);
        }
        if (packageReceiver != null) {
            unregisterReceiver(packageReceiver);
        }
    }
    
    private void setupUninstallProtection() {
        // Monitor for uninstall attempts
        uninstallReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                String action = intent.getAction();
                
                if (Intent.ACTION_UNINSTALL_PACKAGE.equals(action)) {
                    Uri data = intent.getData();
                    if (data != null) {
                        String packageName = data.getSchemeSpecificPart();
                        if (getPackageName().equals(packageName)) {
                            Log.w(TAG, "Uninstall attempt detected!");
                            preventUninstall(context);
                        }
                    }
                }
            }
        };
        
        IntentFilter filter = new IntentFilter();
        filter.addAction(Intent.ACTION_UNINSTALL_PACKAGE);
        filter.addDataScheme("package");
        registerReceiver(uninstallReceiver, filter);
    }
    
    private void registerPackageMonitoring() {
        // Monitor for package changes
        packageReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                String action = intent.getAction();
                Uri data = intent.getData();
                
                if (data != null) {
                    String packageName = data.getSchemeSpecificPart();
                    
                    if (Intent.ACTION_PACKAGE_REMOVED.equals(action) && 
                        getPackageName().equals(packageName)) {
                        
                        Log.e(TAG, "DoomBlock was uninstalled! Attempting recovery...");
                        // This won't execute if app is actually removed, but logs the attempt
                    }
                }
            }
        };
        
        IntentFilter packageFilter = new IntentFilter();
        packageFilter.addAction(Intent.ACTION_PACKAGE_REMOVED);
        packageFilter.addAction(Intent.ACTION_PACKAGE_CHANGED);
        packageFilter.addDataScheme("package");
        registerReceiver(packageReceiver, packageFilter);
    }
    
    private void preventUninstall(Context context) {
        try {
            // Check if device admin is active
            if (!DeviceAdminReceiver.isUninstallProtected(context)) {
                // If device admin is not active, show warning and redirect to enable it
                Toast.makeText(context, 
                    "🚫 Cannot uninstall DoomBlock while blocking is active! " +
                    "Disable device admin first in Settings → Security → Device Admin Apps",
                    Toast.LENGTH_LONG).show();
                
                // Redirect to device admin settings
                Intent adminIntent = new Intent(Settings.ACTION_SECURITY_SETTINGS);
                adminIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(adminIntent);
                
            } else {
                // Device admin is active - show strong warning
                Toast.makeText(context,
                    "⛔ DoomBlock is protected by Device Administrator! " +
                    "To uninstall: Settings → Security → Device Admin Apps → Disable DoomBlock",
                    Toast.LENGTH_LONG).show();
                
                // Log the uninstall attempt
                logUninstallAttempt();
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Error preventing uninstall", e);
        }
    }
    
    private void logUninstallAttempt() {
        SharedPreferences prefs = getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        int attempts = prefs.getInt("uninstall_attempts", 0);
        long timestamp = System.currentTimeMillis();
        
        prefs.edit()
            .putInt("uninstall_attempts", attempts + 1)
            .putLong("last_uninstall_attempt", timestamp)
            .apply();
        
        Log.w(TAG, "Uninstall attempt #" + (attempts + 1) + " logged at " + timestamp);
    }
    
    /**
     * Enable enhanced protection mode
     */
    public static void enableProtection(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        prefs.edit().putBoolean(PROTECTION_ENABLED_KEY, true).apply();
        
        Intent serviceIntent = new Intent(context, UninstallProtectionService.class);
        context.startForegroundService(serviceIntent);
        
        Log.d(TAG, "Uninstall protection enabled");
    }
    
    /**
     * Check if protection is enabled
     */
    public static boolean isProtectionEnabled(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        return prefs.getBoolean(PROTECTION_ENABLED_KEY, false);
    }
}