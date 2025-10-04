import { registerPlugin } from '@capacitor/core';

export interface AppBlockerPlugin {
  /**
   * Get list of installed apps on the device
   */
  getInstalledApps(): Promise<{ apps: AppInfo[] }>;

  /**
   * Block specific apps by package name
   */
  blockApps(options: { packageNames: string[] }): Promise<{ success: boolean }>;

  /**
   * Unblock specific apps by package name  
   */
  unblockApps(options: { packageNames: string[] }): Promise<{ success: boolean }>;

  /**
   * Check if apps are currently blocked
   */
  getBlockedApps(): Promise<{ packageNames: string[] }>;

  /**
   * Get app usage statistics
   */
  getUsageStats(options: { days: number }): Promise<{ stats: AppUsageStats[] }>;

  /**
   * Request necessary permissions for app blocking
   */
  requestPermissions(): Promise<{ granted: boolean }>;

  /**
   * Check if device admin permissions are granted
   */
  checkPermissions(): Promise<{ 
    deviceAdmin: boolean;
    usageStats: boolean; 
    accessibility: boolean;
  }>;

  /**
   * Start the blocking service
   */
  startBlockingService(): Promise<{ success: boolean }>;

  /**
   * Stop the blocking service
   */
  stopBlockingService(): Promise<{ success: boolean }>;

  /**
   * Enable uninstall protection to prevent app removal
   */
  enableUninstallProtection(): Promise<{ success: boolean; message: string }>;

  /**
   * Check current uninstall protection status
   */
  checkUninstallProtection(): Promise<{ 
    deviceAdminProtection: boolean;
    serviceProtection: boolean;
    isFullyProtected: boolean;
  }>;

  /**
   * Get statistics about uninstall attempts
   */
  getUninstallAttempts(): Promise<{ 
    totalAttempts: number;
    lastAttemptTimestamp: number;
    lastAttemptDate?: string;
  }>;
}

export interface AppInfo {
  packageName: string;
  appName: string;
  icon: string; // Base64 encoded icon
  category: string;
  isSystemApp: boolean;
}

export interface AppUsageStats {
  packageName: string;
  appName: string;
  totalTimeInForeground: number; // in milliseconds
  lastTimeUsed: number; // timestamp
  timesLaunched: number;
}

const AppBlocker = registerPlugin<AppBlockerPlugin>('AppBlocker', {
  web: () => import('./web').then(m => new m.AppBlockerWeb()),
});

export default AppBlocker;