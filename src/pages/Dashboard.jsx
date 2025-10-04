import { useState, useEffect } from 'react'
import { Shield, Clock, Target, TrendingUp, Zap, Trophy } from 'lucide-react'
import { useDoomBlock } from '../contexts/DoomBlockContext'

const Dashboard = () => {
  const { state, incrementBlockedAttempts } = useDoomBlock()
  const [currentMessage, setCurrentMessage] = useState('')
  const [showBlockNotification, setShowBlockNotification] = useState(false)

  // Random motivational message on load
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * state.motivationalMessages.length)
    setCurrentMessage(state.motivationalMessages[randomIndex])
  }, [state.motivationalMessages])

  // Simulate blocking a site (for demo purposes)
  const simulateBlock = () => {
    incrementBlockedAttempts()
    setShowBlockNotification(true)
    setTimeout(() => setShowBlockNotification(false), 3000)
  }

  const statsCards = [
    {
      title: 'Sites Blocked Today',
      value: state.statistics.blockedAttempts,
      icon: Shield,
      color: 'text-red-600 bg-red-100',
      change: '+12% from yesterday'
    },
    {
      title: 'Time Saved',
      value: `${state.statistics.timeSaved}min`,
      icon: Clock,
      color: 'text-green-600 bg-green-100',
      change: 'This week'
    },
    {
      title: 'Current Streak',
      value: `${state.statistics.currentStreak} days`,
      icon: Target,
      color: 'text-blue-600 bg-blue-100',
      change: 'Keep it up!'
    },
    {
      title: 'Total Blocks',
      value: state.statistics.totalBlocks,
      icon: TrendingUp,
      color: 'text-purple-600 bg-purple-100',
      change: 'All time'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 text-sm md:text-base">Track your progress and stay motivated</p>
      </div>

      {/* Block Notification */}
      {showBlockNotification && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start space-x-3 animate-slide-up">
          <div className="flex-shrink-0 p-1 bg-red-100 rounded-lg">
            <Shield className="h-5 w-5 text-red-600" />
          </div>
          <div className="flex-1">
            <p className="text-red-800 font-medium text-sm md:text-base">Site Blocked!</p>
            <p className="text-red-600 text-sm">You've been redirected from a distracting website.</p>
          </div>
        </div>
      )}

      {/* Motivational Message */}
      <div className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg animate-bounce-in">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 p-2 bg-white/20 rounded-xl">
            <Zap className="h-6 w-6 md:h-8 md:w-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg md:text-xl font-semibold mb-2">Stay Focused!</h2>
            <p className="text-blue-100 text-sm md:text-base leading-relaxed">{currentMessage}</p>
          </div>
        </div>
      </div>

      {/* Status Overview */}
      <div className="mb-6 card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-2 sm:space-y-0">
          <h3 className="text-lg font-semibold text-gray-900">Blocking Status</h3>
          <div className={`px-4 py-2 rounded-full text-sm font-medium inline-flex items-center justify-center w-fit ${
            state.isBlocking 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${
              state.isBlocking ? 'bg-green-600' : 'bg-red-600'
            }`}></div>
            {state.isBlocking ? 'Active' : 'Inactive'}
          </div>
        </div>
        <p className="text-gray-600 mb-4">
          {state.isBlocking 
            ? `Currently blocking ${state.blockedSites.length} websites to help you stay focused.`
            : 'Blocking is disabled. Enable it to start avoiding distractions.'
          }
        </p>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Shield className="h-4 w-4" />
          <span>Blocked sites: {state.blockedSites.slice(0, 3).join(', ')}</span>
          {state.blockedSites.length > 3 && (
            <span>and {state.blockedSites.length - 3} more</span>
          )}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-4 lg:p-6 animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <div className={`p-2 rounded-xl ${stat.color}`}>
                  <Icon className="h-5 w-5 lg:h-6 lg:w-6" />
                </div>
              </div>
              <div>
                <p className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs lg:text-sm font-medium text-gray-600 mb-1 leading-tight">{stat.title}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Achievement Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Achievement */}
        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-yellow-100 rounded-xl">
              <Trophy className="h-6 w-6 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Latest Achievement</h3>
          </div>
          <div className="bg-yellow-50 rounded-2xl p-5">
            <h4 className="font-semibold text-yellow-800 mb-2 text-base">Focus Warrior! 🏆</h4>
            <p className="text-yellow-700 text-sm leading-relaxed">
              You've blocked 10 distracting websites today. Keep up the great work!
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
          <div className="space-y-4">
            <button
              onClick={simulateBlock}
              className="btn-primary w-full"
            >
              Test Block (Demo)
            </button>
            <button className="btn-secondary w-full">
              Add New Site to Block
            </button>
            <button className="btn-secondary w-full">
              View Detailed Statistics
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard