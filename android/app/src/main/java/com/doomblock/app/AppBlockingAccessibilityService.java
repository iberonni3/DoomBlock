package com.doomblock.app;

import android.accessibilityservice.AccessibilityService;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.util.Log;
import android.view.accessibility.AccessibilityEvent;

import java.util.HashSet;
import java.util.Set;

public class AppBlockingAccessibilityService extends AccessibilityService {
    
    private static final String TAG = "AccessibilityService";
    private static final String PREF_NAME = "DoomBlockPrefs";
    private static final String BLOCKED_APPS_KEY = "blocked_apps";
    
    private Set<String> blockedApps;
    
    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        if (event.getEventType() == AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) {
            if (event.getPackageName() != null) {
                String packageName = event.getPackageName().toString();
                
                // Load blocked apps if not already loaded
                if (blockedApps == null) {
                    loadBlockedApps();
                }
                
                // Check if this is a blocked app
                if (blockedApps.contains(packageName)) {
                    Log.d(TAG, "Accessibility service detected blocked app: " + packageName);
                    blockApp(packageName);
                }
            }
        }
    }
    
    @Override
    public void onInterrupt() {
        Log.d(TAG, "Accessibility service interrupted");
    }
    
    @Override
    public void onCreate() {
        super.onCreate();
        Log.d(TAG, "Accessibility service created");
        loadBlockedApps();
    }
    
    @Override
    public void onDestroy() {
        super.onDestroy();
        Log.d(TAG, "Accessibility service destroyed");
    }
    
    private void loadBlockedApps() {
        SharedPreferences prefs = getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        blockedApps = new HashSet<>(prefs.getStringSet(BLOCKED_APPS_KEY, new HashSet<>()));
        Log.d(TAG, "Accessibility service loaded " + blockedApps.size() + " blocked apps");
    }
    
    private void blockApp(String packageName) {
        try {
            // Method 1: Go to home screen immediately
            Intent homeIntent = new Intent(Intent.ACTION_MAIN);
            homeIntent.addCategory(Intent.CATEGORY_HOME);
            homeIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            startActivity(homeIntent);
            
            // Method 2: Show blocking overlay after a short delay
            android.os.Handler handler = new android.os.Handler(android.os.Looper.getMainLooper());
            handler.postDelayed(new Runnable() {
                @Override
                public void run() {
                    Intent overlayIntent = new Intent(AppBlockingAccessibilityService.this, BlockingOverlayActivity.class);
                    overlayIntent.putExtra("blocked_package", packageName);
                    overlayIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(overlayIntent);
                }
            }, 500); // 500ms delay
            
            Log.d(TAG, "Accessibility service blocked app: " + packageName);
            
        } catch (Exception e) {
            Log.e(TAG, "Error blocking app via accessibility service: " + packageName, e);
        }
    }
}