import { useState } from 'react'
import { Save, Bell, Volume2, Shield, Clock, Zap, RefreshCw } from 'lucide-react'
import { useDoomBlock } from '../contexts/DoomBlockContext'
import UninstallProtection from '../components/UninstallProtection'

const Settings = () => {
  const { state, updateSettings } = useDoomBlock()
  const [settings, setSettings] = useState(state.settings)
  const [showSaveNotification, setShowSaveNotification] = useState(false)

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = () => {
    updateSettings(settings)
    setShowSaveNotification(true)
    setTimeout(() => setShowSaveNotification(false), 3000)
  }

  const resetToDefaults = () => {
    const defaultSettings = {
      motivationalMessages: true,
      soundNotifications: false,
      blockDuration: 25,
      breakDuration: 5,
      strictMode: false
    }
    setSettings(defaultSettings)
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">
          Customize your DoomBlock experience to match your productivity goals
        </p>
      </div>

      {/* Save Notification */}
      {showSaveNotification && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
              <Save className="h-4 w-4 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-green-800 font-medium">Settings saved successfully!</p>
            <p className="text-green-600 text-sm">Your preferences have been updated.</p>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* General Settings */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-3">
              <Shield className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">General</h2>
            </div>
            <p className="text-gray-600 mt-1">Configure basic app behavior</p>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Strict Mode */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-900">Strict Mode</label>
                <p className="text-sm text-gray-500">
                  Prevent disabling blocks for a set period once activated
                </p>
              </div>
              <button
                onClick={() => handleSettingChange('strictMode', !settings.strictMode)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
                  settings.strictMode ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition duration-200 ease-in-out ${
                    settings.strictMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Focus Sessions */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-3">
              <Clock className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Focus Sessions</h2>
            </div>
            <p className="text-gray-600 mt-1">Set up your work and break intervals</p>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Block Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Focus Duration (minutes)
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="15"
                  max="60"
                  value={settings.blockDuration}
                  onChange={(e) => handleSettingChange('blockDuration', parseInt(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-medium text-gray-900 min-w-[3rem]">
                  {settings.blockDuration} min
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                How long you want to focus before taking a break
              </p>
            </div>

            {/* Break Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Break Duration (minutes)
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="5"
                  max="30"
                  value={settings.breakDuration}
                  onChange={(e) => handleSettingChange('breakDuration', parseInt(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-medium text-gray-900 min-w-[3rem]">
                  {settings.breakDuration} min
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Length of breaks between focus sessions
              </p>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-3">
              <Bell className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
            </div>
            <p className="text-gray-600 mt-1">Control when and how you receive notifications</p>
          </div>
          
          <div className="p-6 space-y-6">
            {/* Motivational Messages */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-900">Motivational Messages</label>
                <p className="text-sm text-gray-500">
                  Show encouraging messages when sites are blocked
                </p>
              </div>
              <button
                onClick={() => handleSettingChange('motivationalMessages', !settings.motivationalMessages)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
                  settings.motivationalMessages ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition duration-200 ease-in-out ${
                    settings.motivationalMessages ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Sound Notifications */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-900">Sound Notifications</label>
                <p className="text-sm text-gray-500">
                  Play sound when blocking occurs or sessions start/end
                </p>
              </div>
              <button
                onClick={() => handleSettingChange('soundNotifications', !settings.soundNotifications)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
                  settings.soundNotifications ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition duration-200 ease-in-out ${
                    settings.soundNotifications ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Uninstall Protection */}
        <UninstallProtection />

        {/* App Info */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-3">
              <Zap className="h-6 w-6 text-yellow-600" />
              <h2 className="text-xl font-semibold text-gray-900">About DoomBlock</h2>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong className="text-gray-900">Version:</strong>
                <span className="text-gray-600 ml-2">1.0.0</span>
              </div>
              <div>
                <strong className="text-gray-900">Total Sites Blocked:</strong>
                <span className="text-gray-600 ml-2">{state.blockedSites.length}</span>
              </div>
              <div>
                <strong className="text-gray-900">Time Saved:</strong>
                <span className="text-gray-600 ml-2">
                  {Math.floor(state.statistics.timeSaved / 60)}h {state.statistics.timeSaved % 60}m
                </span>
              </div>
              <div>
                <strong className="text-gray-900">Current Streak:</strong>
                <span className="text-gray-600 ml-2">{state.statistics.currentStreak} days</span>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Tips for better focus:</strong> Start with shorter focus sessions and gradually increase them. 
                Remember to take regular breaks to maintain productivity throughout the day!
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleSave}
            className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            <Save className="h-5 w-5 mr-2" />
            Save Settings
          </button>
          
          <button
            onClick={resetToDefaults}
            className="flex items-center justify-center px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            <RefreshCw className="h-5 w-5 mr-2" />
            Reset to Defaults
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings