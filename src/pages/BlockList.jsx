import { useState } from 'react'
import { Plus, Trash2, Globe, Search, AlertTriangle } from 'lucide-react'
import { useDoomBlock } from '../contexts/DoomBlockContext'

const BlockList = () => {
  const { state, addBlockedSite, removeBlockedSite } = useDoomBlock()
  const [newSite, setNewSite] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [error, setError] = useState('')

  const filteredSites = state.blockedSites.filter(site =>
    site.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddSite = (e) => {
    e.preventDefault()
    setError('')

    if (!newSite.trim()) {
      setError('Please enter a website URL')
      return
    }

    // Basic URL validation
    const urlPattern = /^[a-zA-Z0-9-_.]+\.[a-zA-Z]{2,}$/
    if (!urlPattern.test(newSite.trim())) {
      setError('Please enter a valid website (e.g., facebook.com)')
      return
    }

    if (state.blockedSites.includes(newSite.trim().toLowerCase())) {
      setError('This website is already blocked')
      return
    }

    addBlockedSite(newSite.trim().toLowerCase())
    setNewSite('')
    setShowAddForm(false)
  }

  const handleRemoveSite = (site) => {
    removeBlockedSite(site)
  }

  const popularSites = [
    'facebook.com',
    'twitter.com',
    'instagram.com',
    'tiktok.com',
    'reddit.com',
    'youtube.com',
    'snapchat.com',
    'linkedin.com',
    'pinterest.com',
    'discord.com'
  ]

  const suggestedSites = popularSites.filter(site => !state.blockedSites.includes(site))

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Block List</h1>
        <p className="text-gray-600">
          Manage the websites you want to block to stay focused
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center">
            <Globe className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{state.blockedSites.length}</p>
              <p className="text-sm text-gray-600">Blocked Sites</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center">
            <AlertTriangle className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{state.statistics.totalBlocks}</p>
              <p className="text-sm text-gray-600">Times Blocked</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center">
            <div className={`h-8 w-8 rounded-full mr-3 flex items-center justify-center ${
              state.isBlocking ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}>
              <div className="h-3 w-3 rounded-full bg-current"></div>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {state.isBlocking ? 'Active' : 'Inactive'}
              </p>
              <p className="text-sm text-gray-600">Blocking Status</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Add */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search blocked sites..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Add Button */}
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Site
          </button>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <form onSubmit={handleAddSite} className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex flex-col md:flex-row md:items-end space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-1">
                <label htmlFor="newSite" className="block text-sm font-medium text-gray-700 mb-1">
                  Website URL
                </label>
                <input
                  type="text"
                  id="newSite"
                  value={newSite}
                  onChange={(e) => setNewSite(e.target.value)}
                  placeholder="e.g., facebook.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
              </div>
              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false)
                    setNewSite('')
                    setError('')
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* Blocked Sites List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            Currently Blocked Sites ({filteredSites.length})
          </h2>
        </div>
        
        {filteredSites.length === 0 ? (
          <div className="p-8 text-center">
            <Globe className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm ? 'No sites found' : 'No sites blocked yet'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm 
                ? 'Try a different search term'
                : 'Add websites that distract you to get started'
              }
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {filteredSites.map((site) => (
              <div key={site} className="p-4 flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Globe className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{site}</p>
                    <p className="text-sm text-gray-500">Blocked website</p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveSite(site)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove from block list"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Suggested Sites */}
      {suggestedSites.length > 0 && (
        <div className="mt-8 bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Sites to Block</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {suggestedSites.map((site) => (
              <button
                key={site}
                onClick={() => addBlockedSite(site)}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <span className="text-sm font-medium text-gray-700">{site}</span>
                <Plus className="h-4 w-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default BlockList