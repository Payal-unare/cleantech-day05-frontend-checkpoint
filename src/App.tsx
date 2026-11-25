
import { useEffect, useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import { getCurrentUser } from './services/api'

interface User {
  id: string
  name: string
  email: string
  role: string
  status: string
}

function App() {
  const [token, setToken] = useState<string | null>(null)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [authPage, setAuthPage] = useState<'login' | 'register'>('login')
  const [checkingAuth, setCheckingAuth] = useState(true)

  // Restore the saved session when the app starts.
  useEffect(() => {
    const restoreSession = async () => {
      const localToken = localStorage.getItem('cleantech_token')
      const sessionToken = sessionStorage.getItem('cleantech_token')

      const savedToken = localToken || sessionToken

      if (!savedToken) {
        setCheckingAuth(false)
        return
      }

      try {
        const response = await getCurrentUser(savedToken)

        if (!response.success) {
          throw new Error('Session verification failed.')
        }

        setToken(savedToken)
        setCurrentUser(response.user)
      } catch (error) {
        console.error('Session restoration failed:', error)

        localStorage.removeItem('cleantech_token')
        sessionStorage.removeItem('cleantech_token')
      } finally {
        setCheckingAuth(false)
      }
    }

    restoreSession()
  }, [])

  // Called after successful login or registration.
  const handleAuthentication = (
    authToken: string,
    user: User,
    rememberMe = false
  ) => {
    if (rememberMe) {
      localStorage.setItem('cleantech_token', authToken)
      sessionStorage.removeItem('cleantech_token')
    } else {
      sessionStorage.setItem('cleantech_token', authToken)
      localStorage.removeItem('cleantech_token')
    }

    setToken(authToken)
    setCurrentUser(user)
  }

  // Clear the session during logout.
  const handleLogout = () => {
    localStorage.removeItem('cleantech_token')
    sessionStorage.removeItem('cleantech_token')

    setToken(null)
    setCurrentUser(null)
    setAuthPage('login')
  }

  // Authentication loading screen.
  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F6F0]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCE5DC] border-t-[#075B43]" />
          <p className="text-sm font-medium text-[#53685D]">
            Checking your session...
          </p>
        </div>
      </div>
    )
  }

  // Show dashboard after authentication.
  if (token && currentUser) {
    return (
      <Dashboard
        onLogout={handleLogout}
        user={currentUser}
      />
    )
  }

  // Show registration page.
  if (authPage === 'register') {
    return (
      <Register
        onRegister={handleAuthentication}
        onSwitchToLogin={() => setAuthPage('login')}
      />
    )
  }

  // Show login page.
  return (
    <Login
      onLogin={handleAuthentication}
      onSwitchToRegister={() => setAuthPage('register')}
    />
  )
}

export default App
