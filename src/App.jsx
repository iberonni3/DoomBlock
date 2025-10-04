import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import BlockList from './pages/BlockList'
import Settings from './pages/Settings'
import Statistics from './pages/Statistics'
import AppBlocking from './pages/AppBlocking'
import { DoomBlockProvider } from './contexts/DoomBlockContext'
import './App.css'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <DoomBlockProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/blocklist" element={<BlockList />} />
              <Route path="/appblocking" element={<AppBlocking />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Layout>
        </Router>
      </DoomBlockProvider>
    </QueryClientProvider>
  )
}

export default App
