import { WebPlugin } from '@capacitor/core';
import type { AppBlockerPlugin, AppInfo, AppUsageStats } from './AppBlocker';

export class AppBlockerWeb extends WebPlugin implements AppBlockerPlugin {
  
  async getInstalledApps(): Promise<{ apps: AppInfo[] }> {
    // Web fallback - return mock data for popular social media apps
    const mockApps: AppInfo[] = [
      {
        packageName: 'com.instagram.android',
        appName: 'Instagram',
        icon: '',
        category: 'Social',
        isSystemApp: false
      },
      {
        packageName: 'com.zhiliaoapp.musically',
        appName: 'TikTok',
        icon: '',
        category: 'Social',
        isSystemApp: false
      },
      {
        packageName: 'com.facebook.katana',
        appName: 'Facebook',
        icon: '',
        category: 'Social',
        isSystemApp: false
      },
      {
        packageName: 'com.twitter.android',
        appName: 'Twitter',
        icon: '',
        category: 'Social',
        isSystemApp: false
      },
      {
        packageName: 'com.snapchat.android',
        appName: 'Snapchat',
        icon: '',
        category: 'Social',
        isSystemApp: false
      },
      {
        packageName: 'com.google.android.youtube',
        appName: 'YouTube',
        icon: '',
        category: 'Entertainment',
        isSystemApp: false
      }
    ];
    
    return { apps: mockApps };
  }

  async blockApps(options: { packageNames: string[] }): Promise<{ success: boolean }> {
    console.log('Web: Would block apps:', options.packageNames);
    // In web environment, we can't actually block apps
    // This is for demo purposes only
    return { success: true };
  }

  async unblockApps(options: { packageNames: string[] }): Promise<{ success: boolean }> {
    console.log('Web: Would unblock apps:', options.packageNames);
    return { success: true };
  }

  async getBlockedApps(): Promise<{ packageNames: string[] }> {
    // Return mock blocked apps for web demo
    return { 
      packageNames: [
        'com.instagram.android',
        'com.zhiliaoapp.musically',
        'com.facebook.katana'
      ] 
    };
  }

  async getUsageStats(options: { days: number }): Promise<{ stats: AppUsageStats[] }> {
    // Return mock usage stats for web demo
    const mockStats: AppUsageStats[] = [
      {
        packageName: 'com.instagram.android',
        appName: 'Instagram',
        totalTimeInForeground: 3600000, // 1 hour
        lastTimeUsed: Date.now() - 1800000, // 30 minutes ago
        timesLaunched: 25
      },
      {
        packageName: 'com.zhiliaoapp.musically',
        appName: 'TikTok',
        totalTimeInForeground: 5400000, // 1.5 hours
        lastTimeUsed: Date.now() - 600000, // 10 minutes ago
        timesLaunched: 40
      }
    ];
    
    return { stats: mockStats };
  }

  async requestPermissions(): Promise<{ granted: boolean }> {
    console.log('Web: Cannot request Android permissions');
    return { granted: false };
  }

  async checkPermissions(): Promise<{ 
    deviceAdmin: boolean;
    usageStats: boolean; 
    accessibility: boolean;
  }> {
    return {
      deviceAdmin: false,
      usageStats: false,
      accessibility: false
    };
  }

  async startBlockingService(): Promise<{ success: boolean }> {
    console.log('Web: Cannot start blocking service');
    return { success: false };
  }

  async stopBlockingService(): Promise<{ success: boolean }> {
    console.log('Web: Cannot stop blocking service');
    return { success: false };
  }
}