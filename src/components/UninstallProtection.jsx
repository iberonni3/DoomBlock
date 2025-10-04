import { useState, useEffect } from 'react'
import { Shield, Lock, AlertTriangle, Activity, Calendar, Hash } from 'lucide-react'
import AppBlocker from '../plugins/AppBlocker'

const UninstallProtection = () => {
  const [protectionStatus, setProtectionStatus] = useState({
    deviceAdminProtection: false,
    serviceProtection: false,
    isFullyProtected: false
  })
  const [uninstallAttempts, setUninstallAttempts] = useState({
    totalAttempts: 0,
    lastAttemptTimestamp: 0,
    lastAttemptDate: null
  })
  const [loading, setLoading] = useState(true)
  const [enabling, setEnabling] = useState(false)

  useEffect(() => {
    loadProtectionStatus()
    loadUninstallAttempts()
  }, [])

  const loadProtectionStatus = async () => {
    try {
      const status = await AppBlocker.checkUninstallProtection()
      setProtectionStatus(status)
    } catch (error) {
      console.error('Error loading protection status:', error)
    }
  }

  const loadUninstallAttempts = async () => {
    try {
      const attempts = await AppBlocker.getUninstallAttempts()
      setUninstallAttempts(attempts)
    } catch (error) {
      console.error('Error loading uninstall attempts:', error)
    } finally {
      setLoading(false)
    }
  }

  const enableProtection = async () => {
    try {
      setEnabling(true)
      const result = await AppBlocker.enableUninstallProtection()
      
      if (result.success) {
        await loadProtectionStatus()
        alert('✅ ' + result.message)
      }
    } catch (error) {
      console.error('Error enabling protection:', error)
      alert('❌ ' + error.message)
    } finally {
      setEnabling(false)
    }
  }

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Never'
    return new Date(timestamp).toLocaleString()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading protection status...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Protection Status Card */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Shield className="h-6 w-6 mr-2 text-blue-600" />
            Uninstall Protection
          </h2>
          <div className={`px-4 py-2 rounded-full text-sm font-medium ${
            protectionStatus.isFullyProtected 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {protectionStatus.isFullyProtected ? '🛡️ Protected' : '⚠️ Vulnerable'}
          </div>
        </div>

        <p className="text-gray-600 mb-6">
          Uninstall protection prevents DoomBlock from being removed while blocking is active,
          ensuring you can't bypass your focus goals by uninstalling the app.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Device Admin Protection */}
          <div className={`p-4 rounded-xl border-2 ${
            protectionStatus.deviceAdminProtection 
              ? 'border-green-200 bg-green-50' 
              : 'border-red-200 bg-red-50'
          }`}>
            <div className="flex items-center mb-2">
              <Lock className={`h-5 w-5 mr-2 ${
                protectionStatus.deviceAdminProtection ? 'text-green-600' : 'text-red-600'
              }`} />
              <span className="font-medium text-sm">Device Admin Protection</span>
            </div>
            <p className="text-xs text-gray-600">
              {protectionStatus.deviceAdminProtection 
                ? 'Active - App cannot be uninstalled normally' 
                : 'Inactive - App can be uninstalled freely'
              }
            </p>
          </div>

          {/* Service Protection */}
          <div className={`p-4 rounded-xl border-2 ${
            protectionStatus.serviceProtection 
              ? 'border-green-200 bg-green-50' 
              : 'border-red-200 bg-red-50'
          }`}>
            <div className="flex items-center mb-2">
              <Activity className={`h-5 w-5 mr-2 ${
                protectionStatus.serviceProtection ? 'text-green-600' : 'text-red-600'
              }`} />
              <span className="font-medium text-sm">Service Protection</span>
            </div>
            <p className="text-xs text-gray-600">
              {protectionStatus.serviceProtection 
                ? 'Active - Monitoring uninstall attempts' 
                : 'Inactive - No active monitoring'
              }
            </p>
          </div>
        </div>

        {!protectionStatus.isFullyProtected && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-yellow-800">Protection Not Fully Active</h3>
                <p className="text-yellow-700 text-sm mt-1">
                  {!protectionStatus.deviceAdminProtection 
                    ? "Device Admin must be enabled first. Go to 'Native Apps' tab and grant Device Admin permission."
                    : "Click 'Enable Protection' below to activate uninstall monitoring."
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={enableProtection}
          disabled={enabling || !protectionStatus.deviceAdminProtection}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {enabling ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Enabling...
            </div>
          ) : (
            protectionStatus.serviceProtection ? 'Protection Active' : 'Enable Protection'
          )}
        </button>
      </div>

      {/* Uninstall Attempts Statistics */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <AlertTriangle className="h-5 w-5 mr-2 text-orange-500" />
          Uninstall Attempt Statistics
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-xl">
            <div className="flex items-center mb-2">
              <Hash className="h-5 w-5 text-gray-600 mr-2" />
              <span className="font-medium text-gray-900">Total Attempts</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{uninstallAttempts.totalAttempts}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <div className="flex items-center mb-2">
              <Calendar className="h-5 w-5 text-gray-600 mr-2" />
              <span className="font-medium text-gray-900">Last Attempt</span>
            </div>
            <p className="text-sm text-gray-600">
              {formatDate(uninstallAttempts.lastAttemptTimestamp)}
            </p>
          </div>
        </div>

        {uninstallAttempts.totalAttempts > 0 && (
          <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-orange-800 text-sm">
              <strong>Good news!</strong> Your protection is working. DoomBlock has successfully 
              prevented {uninstallAttempts.totalAttempts} uninstall attempt
              {uninstallAttempts.totalAttempts !== 1 ? 's' : ''}, keeping you focused on your goals.
            </p>
          </div>
        )}
      </div>

      {/* How It Works */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">How Uninstall Protection Works</h3>
        
        <div className="space-y-4 text-sm text-gray-600">
          <div className="flex items-start">
            <div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
              <span className="block w-4 h-4 text-xs font-bold text-blue-600 text-center leading-4">1</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Device Administrator Protection</p>
              <p>When DoomBlock has device admin privileges, Android prevents normal uninstall attempts. 
              Users must manually disable device admin first in Settings → Security → Device Admin Apps.</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
              <span className="block w-4 h-4 text-xs font-bold text-blue-600 text-center leading-4">2</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Active Monitoring</p>
              <p>The protection service monitors for uninstall attempts and shows warnings, 
              making users aware they're trying to bypass their focus goals.</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-blue-100 rounded-full p-1 mr-3 mt-1">
              <span className="block w-4 h-4 text-xs font-bold text-blue-600 text-center leading-4">3</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Attempt Logging</p>
              <p>All uninstall attempts are logged with timestamps, helping you track 
              moments when you tried to bypass your digital wellness goals.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UninstallProtection