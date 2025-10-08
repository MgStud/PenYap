import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { User } from 'firebase/auth'
import { onAuthStateChange } from './lib/auth'
import LoginPage from './pages/LoginPage'
import ChatPage from './pages/ChatPage'
import HomePage from './pages/HomePage'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route 
            path="/login" 
            element={user ? <Navigate to="/home" replace /> : <LoginPage />} 
          />
          <Route 
            path="/home" 
            element={user ? <HomePage /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/chat/:serverId?/:channelId?" 
            element={user ? <ChatPage /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/" 
            element={<Navigate to={user ? "/home" : "/login"} replace />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
