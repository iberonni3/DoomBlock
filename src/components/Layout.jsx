import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Shield, BarChart3, Settings, List, Menu, X, Smartphone } from 'lucide-react'
import { useDoomBlock } from '../contexts/DoomBlockContext'
import BottomNav from './BottomNav'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { state, toggleBlocking } = useDoomBlock()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: BarChart3 },
    { name: 'Block List', href: '/blocklist', icon: List },
    { name: 'Native Apps', href: '/appblocking', icon: Smartphone },
    { name: 'Statistics', href: '/statistics', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 md:w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">DoomBlock</h1>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-3 rounded-lg hover:bg-gray-100 touch-target"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Status indicator */}
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Blocking Status</span>
              <button
                onClick={toggleBlocking}
                className={`relative inline-flex h-8 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 touch-target ${
                  state.isBlocking ? 'bg-blue-600' : 'bg-gray-200'
                }`}
                aria-label={state.isBlocking ? 'Disable blocking' : 'Enable blocking'}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 rounded-full bg-white shadow-lg transform ring-0 transition duration-200 ease-in-out ${
                    state.isBlocking ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            <p className={`text-xs mt-1 ${state.isBlocking ? 'text-green-600' : 'text-red-600'}`}>
              {state.isBlocking ? 'Active - Blocking enabled' : 'Inactive - Blocking disabled'}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`group flex items-center px-4 py-3 text-base font-medium rounded-xl transition-colors duration-200 touch-target ${
                        isActive(item.href)
                          ? 'bg-blue-100 text-blue-900 shadow-sm'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 active:bg-gray-100'
                      }`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <Icon
                        className={`mr-3 h-5 w-5 flex-shrink-0 ${
                          isActive(item.href) ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                        }`}
                      />
                      {item.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t">
            <p className="text-xs text-gray-500">
              Stay focused, stay productive! 🎯
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile header */}
        <div className="md:hidden bg-white shadow-sm p-4 flex items-center justify-between border-b border-gray-100">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-3 rounded-lg hover:bg-gray-100 active:bg-gray-200 touch-target"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-gray-700" />
          </button>
          <div className="flex items-center space-x-3">
            <Shield className="h-7 w-7 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">DoomBlock</h1>
          </div>
          <div className="w-12" /> {/* Spacer for balance */}
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-8 pb-20 md:pb-8">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
      
      {/* Bottom Navigation for Mobile */}
      <BottomNav />
    </div>
  )
}

export default Layout