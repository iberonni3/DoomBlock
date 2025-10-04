import { createContext, useContext, useReducer, useEffect } from 'react'

const DoomBlockContext = createContext()

const initialState = {
  blockedSites: [
    'facebook.com',
    'twitter.com',
    'instagram.com',
    'tiktok.com',
    'reddit.com',
    'youtube.com'
  ],
  isBlocking: true,
  statistics: {
    blockedAttempts: 0,
    timeSaved: 0,
    currentStreak: 0,
    longestStreak: 0,
    totalBlocks: 0
  },
  settings: {
    motivationalMessages: true,
    soundNotifications: false,
    blockDuration: 25,
    breakDuration: 5,
    strictMode: false
  },
  motivationalMessages: [
    "You're staying focused! 🎯",
    "Great job avoiding distractions! 💪",
    "Your future self thanks you! 🌟",
    "Focus is your superpower! ⚡",
    "You're building better habits! 🏆",
    "Stay strong, stay focused! 🚀"
  ]
}

function doomBlockReducer(state, action) {
  switch (action.type) {
    case 'ADD_BLOCKED_SITE':
      return {
        ...state,
        blockedSites: [...state.blockedSites, action.payload]
      }
    case 'REMOVE_BLOCKED_SITE':
      return {
        ...state,
        blockedSites: state.blockedSites.filter(site => site !== action.payload)
      }
    case 'TOGGLE_BLOCKING':
      return {
        ...state,
        isBlocking: !state.isBlocking
      }
    case 'INCREMENT_BLOCKED_ATTEMPTS':
      return {
        ...state,
        statistics: {
          ...state.statistics,
          blockedAttempts: state.statistics.blockedAttempts + 1,
          totalBlocks: state.statistics.totalBlocks + 1,
          timeSaved: state.statistics.timeSaved + 5 // Assume 5 minutes saved per block
        }
      }
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      }
    case 'UPDATE_STREAK':
      return {
        ...state,
        statistics: {
          ...state.statistics,
          currentStreak: action.payload,
          longestStreak: Math.max(state.statistics.longestStreak, action.payload)
        }
      }
    case 'LOAD_STATE':
      return { ...state, ...action.payload }
    default:
      return state
  }
}

export function DoomBlockProvider({ children }) {
  const [state, dispatch] = useReducer(doomBlockReducer, initialState)

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('doomblock-state')
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState)
        dispatch({ type: 'LOAD_STATE', payload: parsedState })
      } catch (error) {
        console.error('Failed to load saved state:', error)
      }
    }
  }, [])

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('doomblock-state', JSON.stringify(state))
  }, [state])

  const value = {
    state,
    dispatch,
    addBlockedSite: (site) => dispatch({ type: 'ADD_BLOCKED_SITE', payload: site }),
    removeBlockedSite: (site) => dispatch({ type: 'REMOVE_BLOCKED_SITE', payload: site }),
    toggleBlocking: () => dispatch({ type: 'TOGGLE_BLOCKING' }),
    incrementBlockedAttempts: () => dispatch({ type: 'INCREMENT_BLOCKED_ATTEMPTS' }),
    updateSettings: (settings) => dispatch({ type: 'UPDATE_SETTINGS', payload: settings }),
    updateStreak: (streak) => dispatch({ type: 'UPDATE_STREAK', payload: streak })
  }

  return (
    <DoomBlockContext.Provider value={value}>
      {children}
    </DoomBlockContext.Provider>
  )
}

export function useDoomBlock() {
  const context = useContext(DoomBlockContext)
  if (!context) {
    throw new Error('useDoomBlock must be used within a DoomBlockProvider')
  }
  return context
}