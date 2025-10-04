import { useState, useEffect } from 'react'
import { Smartphone, Shield, Settings, CheckCircle, AlertCircle, Clock, BarChart3 } from 'lucide-react'
import AppBlocker from '../plugins/AppBlocker'
import { useDoomBlock } from '../contexts/DoomBlockContext'

const AppBlocking = () => {
  const { state } = useDoomBlock()
  const [installedApps, setInstalledApps] = useState([])
  const [blockedApps, setBlockedApps] = useState([])
  const [usageStats, setUsageStats] = useState([])
  const [permissions, setPermissions] = useState({
    deviceAdmin: false,
    usageStats: false,
    accessibility: false
  })
  const [loading, setLoading] = useState(true)
  const [blockingEnabled, setBlockingEnabled] = useState(false)

  useEffect(() => {
    loadAppData()
  }, [])

  const loadAppData = async () => {
    try {
      setLoading(true)
      
      // Load installed apps
      const { apps } = await AppBlocker.getInstalledApps()
      setInstalledApps(apps.filter(app => !app.isSystemApp))
      
      // Load blocked apps
      const { packageNames } = await AppBlocker.getBlockedApps()
      setBlockedApps(packageNames)
      
      // Load usage statistics
      const { stats } = await AppBlocker.getUsageStats({ days: 7 })
      setUsageStats(stats)
      
      // Check permissions
      const perms = await AppBlocker.checkPermissions()
      setPermissions(perms)
      
    } catch (error) {
      console.error('Error loading app data:', error)
    } finally {
      setLoading(false)
    }
  }

  const requestPermissions = async () => {
    try {
      const { granted } = await AppBlocker.requestPermissions()
      if (granted) {
        await loadAppData()
      }
    } catch (error) {
      console.error('Error requesting permissions:', error)
    }
  }

  const toggleAppBlocking = async (packageName) => {
    try {
      if (blockedApps.includes(packageName)) {
        await AppBlocker.unblockApps({ packageNames: [packageName] })
        setBlockedApps(prev => prev.filter(pkg => pkg !== packageName))
      } else {
        await AppBlocker.blockApps({ packageNames: [packageName] })
        setBlockedApps(prev => [...prev, packageName])
      }
    } catch (error) {
      console.error('Error toggling app blocking:', error)
    }
  }

  const startBlockingService = async () => {
    try {
      const { success } = await AppBlocker.startBlockingService()
      setBlockingEnabled(success)
    } catch (error) {
      console.error('Error starting blocking service:', error)
    }
  }

  const stopBlockingService = async () => {
    try {
      const { success } = await AppBlocker.stopBlockingService()
      setBlockingEnabled(!success)
    } catch (error) {
      console.error('Error stopping blocking service:', error)
    }
  }

  const formatTime = (milliseconds) => {
    const minutes = Math.floor(milliseconds / 60000)
    const hours = Math.floor(minutes / 60)
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`
    }
    return `${minutes}m`
  }

  const hasAllPermissions = permissions.deviceAdmin && permissions.usageStats && permissions.accessibility

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading app data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 flex items-center">
          <Smartphone className="h-8 w-8 mr-3 text-blue-600" />
          Native App Blocking
        </h1>
        <p className="text-gray-600 text-sm md:text-base">
          Block and monitor local Android apps like Instagram, TikTok, and more
        </p>
      </div>

      {/* Permissions Status */}
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Settings className="h-6 w-6 mr-2 text-blue-600" />
            Required Permissions
          </h2>
          {!hasAllPermissions && (
            <button
              onClick={requestPermissions}
              className="btn-primary text-sm"
            >
              Grant Permissions
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-xl border-2 ${
            permissions.deviceAdmin ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
          }`}>
            <div className="flex items-center mb-2">
              {permissions.deviceAdmin ? (
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
              )}
              <span className="font-medium text-sm">Device Admin</span>
            </div>
            <p className="text-xs text-gray-600">Required for app control and blocking</p>
          </div>

          <div className={`p-4 rounded-xl border-2 ${
            permissions.usageStats ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
          }`}>
            <div className="flex items-center mb-2">
              {permissions.usageStats ? (
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
              )}
              <span className="font-medium text-sm">Usage Stats</span>
            </div>
            <p className="text-xs text-gray-600">Required for monitoring app usage</p>
          </div>

          <div className={`p-4 rounded-xl border-2 ${
            permissions.accessibility ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
          }`}>
            <div className="flex items-center mb-2">
              {permissions.accessibility ? (
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
              )}
              <span className="font-medium text-sm">Accessibility</span>
            </div>
            <p className="text-xs text-gray-600">Required for detecting app launches</p>
          </div>
        </div>

        {!hasAllPermissions && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              <strong>Note:</strong> All permissions are required for the app blocking functionality to work properly.
              You'll need to manually grant these permissions in your device settings.
            </p>
          </div>
        )}
      </div>

      {/* Blocking Service Control */}
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Shield className="h-6 w-6 mr-2 text-blue-600" />
            Blocking Service
          </h2>
          <div className={`px-4 py-2 rounded-full text-sm font-medium ${
            blockingEnabled ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {blockingEnabled ? 'Running' : 'Stopped'}
          </div>
        </div>

        <p className="text-gray-600 mb-4">
          {blockingEnabled 
            ? 'The blocking service is actively monitoring and blocking selected apps.'
            : 'Start the service to begin blocking selected apps in the background.'
          }
        </p>

        <div className="flex space-x-3">
          {!blockingEnabled ? (
            <button
              onClick={startBlockingService}
              disabled={!hasAllPermissions}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start Blocking Service
            </button>
          ) : (
            <button
              onClick={stopBlockingService}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Stop Blocking Service
            </button>
          )}
        </div>
      </div>

      {/* App Usage Statistics */}
      {usageStats.length > 0 && (
        <div className="card p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="h-6 w-6 mr-2 text-blue-600" />
            App Usage (Last 7 Days)
          </h2>
          <div className="space-y-4">
            {usageStats.map((app) => (
              <div key={app.packageName} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{app.appName}</h3>
                  <p className="text-sm text-gray-600">
                    {formatTime(app.totalTimeInForeground)} • {app.timesLaunched} launches
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {new Date(app.lastTimeUsed).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Installed Apps List */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Installed Apps ({installedApps.length})
        </h2>

        {installedApps.length === 0 ? (
          <div className="text-center py-8">
            <Smartphone className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Apps Found</h3>
            <p className="text-gray-600">
              Unable to load installed apps. Make sure you've granted all necessary permissions.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {installedApps.map((app) => (
              <div key={app.packageName} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="flex items-center flex-1">
                  <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <Smartphone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{app.appName}</h3>
                    <p className="text-sm text-gray-600">{app.packageName}</p>
                    <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full mt-1">
                      {app.category}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => toggleAppBlocking(app.packageName)}
                  disabled={!hasAllPermissions}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    blockedApps.includes(app.packageName)
                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  {blockedApps.includes(app.packageName) ? 'Unblock' : 'Block'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AppBlocking