import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, Clock, Target, Award, Calendar, Activity, Trophy } from 'lucide-react'
import { useDoomBlock } from '../contexts/DoomBlockContext'

const Statistics = () => {
  const { state } = useDoomBlock()

  // Mock data for charts (in a real app, this would come from actual usage data)
  const weeklyData = [
    { day: 'Mon', blocked: 8, timeSaved: 40 },
    { day: 'Tue', blocked: 12, timeSaved: 60 },
    { day: 'Wed', blocked: 6, timeSaved: 30 },
    { day: 'Thu', blocked: 15, timeSaved: 75 },
    { day: 'Fri', blocked: 10, timeSaved: 50 },
    { day: 'Sat', blocked: 5, timeSaved: 25 },
    { day: 'Sun', blocked: 7, timeSaved: 35 }
  ]

  const siteDistribution = [
    { name: 'Facebook', value: 35, color: '#3b82f6' },
    { name: 'YouTube', value: 25, color: '#ef4444' },
    { name: 'Twitter', value: 20, color: '#06b6d4' },
    { name: 'Instagram', value: 12, color: '#f59e0b' },
    { name: 'Others', value: 8, color: '#6b7280' }
  ]

  const monthlyTrend = [
    { month: 'Jan', productivity: 65 },
    { month: 'Feb', productivity: 70 },
    { month: 'Mar', productivity: 68 },
    { month: 'Apr', productivity: 75 },
    { month: 'May', productivity: 82 },
    { month: 'Jun', productivity: 85 }
  ]

  const achievements = [
    {
      title: 'Focus Master',
      description: 'Blocked 100 distracting websites',
      icon: Target,
      color: 'text-blue-600 bg-blue-100',
      unlocked: state.statistics.totalBlocks >= 100
    },
    {
      title: 'Time Saver',
      description: 'Saved 10+ hours this month',
      icon: Clock,
      color: 'text-green-600 bg-green-100',
      unlocked: state.statistics.timeSaved >= 600
    },
    {
      title: 'Streak Champion',
      description: 'Maintained focus for 7 days straight',
      icon: Award,
      color: 'text-purple-600 bg-purple-100',
      unlocked: state.statistics.currentStreak >= 7
    },
    {
      title: 'Productivity Pro',
      description: 'Consistently avoided distractions',
      icon: TrendingUp,
      color: 'text-yellow-600 bg-yellow-100',
      unlocked: state.statistics.totalBlocks >= 50
    }
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Statistics</h1>
        <p className="text-gray-600 text-sm md:text-base">
          Track your progress and see how you're building better digital habits
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
        <div className="card p-4 lg:p-6">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-red-100 rounded-xl">
                <Activity className="h-5 w-5 lg:h-6 lg:w-6 text-red-600" />
              </div>
            </div>
            <div>
              <p className="text-xl lg:text-2xl font-bold text-gray-900">{state.statistics.totalBlocks}</p>
              <p className="text-xs lg:text-sm text-gray-600 leading-tight">Total Blocks</p>
            </div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +23% this week
            </div>
          </div>
        </div>

        <div className="card p-4 lg:p-6">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-green-100 rounded-xl">
                <Clock className="h-5 w-5 lg:h-6 lg:w-6 text-green-600" />
              </div>
            </div>
            <div>
              <p className="text-xl lg:text-2xl font-bold text-gray-900">{Math.floor(state.statistics.timeSaved / 60)}h {state.statistics.timeSaved % 60}m</p>
              <p className="text-xs lg:text-sm text-gray-600 leading-tight">Time Saved</p>
            </div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +15% this week
            </div>
          </div>
        </div>

        <div className="card p-4 lg:p-6">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-blue-100 rounded-xl">
                <Target className="h-5 w-5 lg:h-6 lg:w-6 text-blue-600" />
              </div>
            </div>
            <div>
              <p className="text-xl lg:text-2xl font-bold text-gray-900">{state.statistics.currentStreak}</p>
              <p className="text-xs lg:text-sm text-gray-600 leading-tight">Current Streak</p>
            </div>
            <div className="flex items-center text-xs text-blue-600">
              <Calendar className="h-3 w-3 mr-1" />
              Keep it up!
            </div>
          </div>
        </div>

        <div className="card p-4 lg:p-6">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-purple-100 rounded-xl">
                <Award className="h-5 w-5 lg:h-6 lg:w-6 text-purple-600" />
              </div>
            </div>
            <div>
              <p className="text-xl lg:text-2xl font-bold text-gray-900">{state.statistics.longestStreak}</p>
              <p className="text-xs lg:text-sm text-gray-600 leading-tight">Best Streak</p>
            </div>
            <div className="flex items-center text-xs text-purple-600">
              <Trophy className="h-3 w-3 mr-1" />
              Personal record
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-6 mb-6">
        {/* Weekly Activity */}
        <div className="card p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Activity</h3>
          <div className="w-full overflow-x-auto">
            <ResponsiveContainer width="100%" height={200} minWidth={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  fontSize={12}
                  tick={{ fill: '#64748b' }}
                />
                <YAxis 
                  fontSize={12}
                  tick={{ fill: '#64748b' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
                <Bar 
                  dataKey="blocked" 
                  fill="#3b82f6" 
                  name="Sites Blocked"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Blocked Sites */}
        <div className="card p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Blocked Sites</h3>
          <div className="w-full">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={siteDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                  fontSize={10}
                >
                  {siteDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Productivity Trend */}
      <div className="card p-4 md:p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Productivity Trend</h3>
        <div className="w-full overflow-x-auto">
          <ResponsiveContainer width="100%" height={250} minWidth={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="month" 
                fontSize={12}
                tick={{ fill: '#64748b' }}
              />
              <YAxis 
                fontSize={12}
                tick={{ fill: '#64748b' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '14px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="productivity" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                name="Productivity Score"
                activeDot={{ r: 6, fill: '#10b981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Achievements */}
      <div className="card p-4 md:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Achievements</h3>
        <div className="space-y-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <div
                key={index}
                className={`p-4 border rounded-2xl transition-all ${
                  achievement.unlocked
                    ? 'border-green-200 bg-green-50 animate-fade-in'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-3 rounded-xl flex-shrink-0 ${
                    achievement.unlocked ? achievement.color : 'bg-gray-200 text-gray-400'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`font-semibold text-base ${
                        achievement.unlocked ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {achievement.title}
                      </h4>
                      {achievement.unlocked && (
                        <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full ml-2 flex-shrink-0">
                          ✓ Unlocked
                        </span>
                      )}
                    </div>
                    <p className={`text-sm leading-relaxed ${
                      achievement.unlocked ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Statistics