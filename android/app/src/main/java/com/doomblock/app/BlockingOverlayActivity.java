package com.doomblock.app;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;
import android.content.pm.PackageManager;
import android.content.pm.ApplicationInfo;
import android.util.Log;

public class BlockingOverlayActivity extends Activity {
    
    private static final String TAG = "BlockingOverlay";
    
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        // Create a simple blocking overlay layout programmatically
        setContentView(createBlockingLayout());
        
        // Get the blocked app package name
        String blockedPackage = getIntent().getStringExtra("blocked_package");
        if (blockedPackage != null) {
            setupBlockingInterface(blockedPackage);
        }
    }
    
    private View createBlockingLayout() {
        // Create a simple linear layout programmatically
        android.widget.LinearLayout layout = new android.widget.LinearLayout(this);
        layout.setOrientation(android.widget.LinearLayout.VERTICAL);
        layout.setBackgroundColor(0xFF1F2937); // Dark background
        layout.setPadding(40, 100, 40, 100);
        layout.setGravity(android.view.Gravity.CENTER);
        
        // Title
        TextView title = new TextView(this);
        title.setText("🚫 App Blocked");
        title.setTextSize(28);
        title.setTextColor(0xFFFFFFFF);
        title.setGravity(android.view.Gravity.CENTER);
        title.setPadding(0, 0, 0, 30);
        layout.addView(title);
        
        // Message
        TextView message = new TextView(this);
        message.setText("DoomBlock has blocked this app to help you stay focused.");
        message.setTextSize(16);
        message.setTextColor(0xFFD1D5DB);
        message.setGravity(android.view.Gravity.CENTER);
        message.setPadding(0, 0, 0, 50);
        layout.addView(message);
        
        // App name
        TextView appName = new TextView(this);
        appName.setId(android.R.id.text1);
        appName.setTextSize(20);
        appName.setTextColor(0xFF3B82F6);
        appName.setGravity(android.view.Gravity.CENTER);
        appName.setPadding(0, 0, 0, 40);
        layout.addView(appName);
        
        // Stay Focused button
        Button stayFocusedBtn = new Button(this);
        stayFocusedBtn.setId(android.R.id.button1);
        stayFocusedBtn.setText("Stay Focused");
        stayFocusedBtn.setBackgroundColor(0xFF10B981);
        stayFocusedBtn.setTextColor(0xFFFFFFFF);
        stayFocusedBtn.setPadding(40, 30, 40, 30);
        android.widget.LinearLayout.LayoutParams btnParams1 = 
            new android.widget.LinearLayout.LayoutParams(
                android.widget.LinearLayout.LayoutParams.MATCH_PARENT, 
                android.widget.LinearLayout.LayoutParams.WRAP_CONTENT
            );
        btnParams1.setMargins(0, 0, 0, 20);
        stayFocusedBtn.setLayoutParams(btnParams1);
        layout.addView(stayFocusedBtn);
        
        // View Progress button
        Button viewProgressBtn = new Button(this);
        viewProgressBtn.setId(android.R.id.button2);
        viewProgressBtn.setText("View Progress");
        viewProgressBtn.setBackgroundColor(0xFF6B7280);
        viewProgressBtn.setTextColor(0xFFFFFFFF);
        viewProgressBtn.setPadding(40, 30, 40, 30);
        android.widget.LinearLayout.LayoutParams btnParams2 = 
            new android.widget.LinearLayout.LayoutParams(
                android.widget.LinearLayout.LayoutParams.MATCH_PARENT, 
                android.widget.LinearLayout.LayoutParams.WRAP_CONTENT
            );
        viewProgressBtn.setLayoutParams(btnParams2);
        layout.addView(viewProgressBtn);
        
        return layout;
    }
    
    private void setupBlockingInterface(String packageName) {
        try {
            // Get app name from package manager
            PackageManager pm = getPackageManager();
            ApplicationInfo appInfo = pm.getApplicationInfo(packageName, 0);
            String appName = appInfo.loadLabel(pm).toString();
            
            // Set app name in the interface
            TextView appNameView = findViewById(android.R.id.text1);
            appNameView.setText("Blocked: " + appName);
            
            // Set up button click listeners
            Button stayFocusedBtn = findViewById(android.R.id.button1);
            stayFocusedBtn.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    // Go to home screen
                    Intent homeIntent = new Intent(Intent.ACTION_MAIN);
                    homeIntent.addCategory(Intent.CATEGORY_HOME);
                    homeIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(homeIntent);
                    finish();
                }
            });
            
            Button viewProgressBtn = findViewById(android.R.id.button2);
            viewProgressBtn.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    // Open DoomBlock app to statistics page
                    Intent appIntent = new Intent(BlockingOverlayActivity.this, MainActivity.class);
                    appIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    appIntent.putExtra("navigate_to", "statistics");
                    startActivity(appIntent);
                    finish();
                }
            });
            
        } catch (PackageManager.NameNotFoundException e) {
            Log.e(TAG, "Could not find app info for package: " + packageName, e);
            
            TextView appNameView = findViewById(android.R.id.text1);
            appNameView.setText("Blocked: " + packageName);
        }
    }
    
    @Override
    public void onBackPressed() {
        // Prevent back button from closing the overlay
        // User must use the buttons to dismiss
    }
}