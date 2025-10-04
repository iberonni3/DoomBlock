package com.doomblock.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.app.usage.UsageEvents;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.util.Log;

import androidx.core.app.NotificationCompat;

import java.util.HashSet;
import java.util.Set;

public class AppBlockingService extends Service {
    
    private static final String TAG = "AppBlockingService";
    private static final String CHANNEL_ID = "DoomBlockChannel";
    private static final int NOTIFICATION_ID = 1001;
    private static final String PREF_NAME = "DoomBlockPrefs";
    private static final String BLOCKED_APPS_KEY = "blocked_apps";
    
    private Handler handler;
    private Runnable monitoringTask;
    private Set<String> blockedApps;
    private UsageStatsManager usageStatsManager;
    private long lastCheckTime;
    
    @Override
    public void onCreate() {
        super.onCreate();
        Log.d(TAG, "AppBlockingService created");
        
        createNotificationChannel();
        
        handler = new Handler(Looper.getMainLooper());
        usageStatsManager = (UsageStatsManager) getSystemService(Context.USAGE_STATS_SERVICE);
        lastCheckTime = System.currentTimeMillis();
        
        loadBlockedApps();
        setupMonitoringTask();
    }
    
    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        Log.d(TAG, "AppBlockingService started");
        
        if (intent != null) {
            String action = intent.getAction();
            if ("START_BLOCKING".equals(action)) {
                startForegroundService();
                startMonitoring();
            } else if ("UPDATE_BLOCKED_APPS".equals(action)) {
                loadBlockedApps();
            }
        }
        
        return START_STICKY; // Restart if killed
    }
    
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
    
    @Override
    public void onDestroy() {
        super.onDestroy();
        Log.d(TAG, "AppBlockingService destroyed");
        stopMonitoring();
    }
    
    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID,
                "DoomBlock Service",
                NotificationManager.IMPORTANCE_LOW
            );
            channel.setDescription("Background service for app blocking");
            channel.setShowBadge(false);
            
            NotificationManager manager = getSystemService(NotificationManager.class);
            manager.createNotificationChannel(channel);
        }
    }
    
    private void startForegroundService() {
        Intent notificationIntent = new Intent(this, MainActivity.class);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            this, 0, notificationIntent, 
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        
        Notification notification = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("DoomBlock Active")
            .setContentText("Monitoring and blocking selected apps")
            .setSmallIcon(android.R.drawable.ic_lock_lock)
            .setContentIntent(pendingIntent)
            .setOngoing(true)
            .build();
        
        startForeground(NOTIFICATION_ID, notification);
    }
    
    private void loadBlockedApps() {
        SharedPreferences prefs = getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
        blockedApps = new HashSet<>(prefs.getStringSet(BLOCKED_APPS_KEY, new HashSet<>()));
        Log.d(TAG, "Loaded " + blockedApps.size() + " blocked apps");
    }
    
    private void setupMonitoringTask() {
        monitoringTask = new Runnable() {
            @Override
            public void run() {
                if (blockedApps != null && !blockedApps.isEmpty()) {
                    checkForBlockedApps();
                }
                
                // Check every second
                handler.postDelayed(this, 1000);
            }
        };
    }
    
    private void startMonitoring() {
        if (monitoringTask != null) {
            handler.post(monitoringTask);
            Log.d(TAG, "Started app monitoring");
        }
    }
    
    private void stopMonitoring() {
        if (handler != null && monitoringTask != null) {
            handler.removeCallbacks(monitoringTask);
            Log.d(TAG, "Stopped app monitoring");
        }
    }
    
    private void checkForBlockedApps() {
        try {
            long currentTime = System.currentTimeMillis();
            
            // Query usage events from last check to now
            UsageEvents events = usageStatsManager.queryEvents(lastCheckTime, currentTime);
            UsageEvents.Event event = new UsageEvents.Event();
            
            while (events.hasNextEvent()) {
                events.getNextEvent(event);
                
                // Check for app moved to foreground events
                if (event.getEventType() == UsageEvents.Event.MOVE_TO_FOREGROUND) {
                    String packageName = event.getPackageName();
                    
                    if (blockedApps.contains(packageName)) {
                        Log.d(TAG, "Blocked app detected: " + packageName);
                        blockApp(packageName);
                    }
                }
            }
            
            lastCheckTime = currentTime;
            
        } catch (Exception e) {
            Log.e(TAG, "Error checking for blocked apps", e);
        }
    }
    
    private void blockApp(String packageName) {
        try {
            // Method 1: Go to home screen
            Intent homeIntent = new Intent(Intent.ACTION_MAIN);
            homeIntent.addCategory(Intent.CATEGORY_HOME);
            homeIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            startActivity(homeIntent);
            
            // Method 2: Show blocking overlay
            Intent overlayIntent = new Intent(this, BlockingOverlayActivity.class);
            overlayIntent.putExtra("blocked_package", packageName);
            overlayIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            startActivity(overlayIntent);
            
            // Show notification
            showBlockingNotification(packageName);
            
            Log.d(TAG, "Successfully blocked app: " + packageName);
            
        } catch (Exception e) {
            Log.e(TAG, "Error blocking app: " + packageName, e);
        }
    }
    
    private void showBlockingNotification(String packageName) {
        try {
            NotificationManager notificationManager = 
                (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            
            Notification notification = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setContentTitle("App Blocked")
                .setContentText("DoomBlock prevented you from opening " + packageName)
                .setSmallIcon(android.R.drawable.ic_delete)
                .setAutoCancel(true)
                .setPriority(NotificationCompat.PRIORITY_DEFAULT)
                .build();
            
            notificationManager.notify((int) System.currentTimeMillis(), notification);
            
        } catch (Exception e) {
            Log.e(TAG, "Error showing blocking notification", e);
        }
    }
}