import { Link, useLocation } from 'react-router-dom'
import { BarChart3, List, Settings, Home, Smartphone } from 'lucide-react'

const BottomNav = () => {
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Websites', href: '/blocklist', icon: List },
    { name: 'Native Apps', href: '/appblocking', icon: Smartphone },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
      <div className="grid grid-cols-4">
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex flex-col items-center justify-center py-3 px-2 text-xs font-medium transition-colors duration-200 touch-target ${
                isActive(item.href)
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700 active:bg-gray-50'
              }`}
            >
              <Icon
                className={`h-6 w-6 mb-1 ${
                  isActive(item.href) ? 'text-blue-600' : 'text-gray-400'
                }`}
              />
              <span className="leading-none">{item.name}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default BottomNav