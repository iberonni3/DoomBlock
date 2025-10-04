package com.doomblock.app;

import android.app.admin.DeviceAdminReceiver;
import android.app.admin.DevicePolicyManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.util.Log;
import android.widget.Toast;

public class DeviceAdminReceiver extends DeviceAdminReceiver {
    
    private static final String TAG = "DeviceAdminReceiver";

    @Override
    public void onEnabled(Context context, Intent intent) {
        super.onEnabled(context, intent);
        Log.d(TAG, "Device admin enabled for DoomBlock");
        
        // Start the blocking service when device admin is enabled
        Intent serviceIntent = new Intent(context, AppBlockingService.class);
        serviceIntent.setAction("START_BLOCKING");
        context.startForegroundService(serviceIntent);
    }

    @Override
    public void onDisabled(Context context, Intent intent) {
        super.onDisabled(context, intent);
        Log.d(TAG, "Device admin disabled for DoomBlock");
        
        // Show warning about losing protection
        Toast.makeText(context, "⚠️ DoomBlock protection disabled! Apps can now be accessed freely.", 
            Toast.LENGTH_LONG).show();
        
        // Stop the blocking service when device admin is disabled
        Intent serviceIntent = new Intent(context, AppBlockingService.class);
        context.stopService(serviceIntent);
    }
    
    @Override
    public void onDisableRequested(Context context, Intent intent) {
        // This is called when user tries to disable device admin
        Log.w(TAG, "User attempting to disable device admin!");
        
        // Show warning message
        Toast.makeText(context, "⚠️ Disabling DoomBlock will remove app blocking protection!", 
            Toast.LENGTH_LONG).show();
        
        // Return message shown in the disable confirmation dialog
        return "Disabling DoomBlock will remove all app blocking and allow unrestricted access to blocked apps. Are you sure you want to proceed?";
    }
    
    /**
     * Prevent uninstalling the app by keeping device admin active
     */
    public static boolean isUninstallProtected(Context context) {
        try {
            DevicePolicyManager devicePolicyManager = (DevicePolicyManager) 
                context.getSystemService(Context.DEVICE_POLICY_SERVICE);
            ComponentName adminComponent = new ComponentName(context, DeviceAdminReceiver.class);
            
            return devicePolicyManager.isAdminActive(adminComponent);
        } catch (Exception e) {
            Log.e(TAG, "Error checking uninstall protection", e);
            return false;
        }
    }
}