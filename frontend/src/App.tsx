import { useEffect, useState } from 'react'
import axios from 'axios'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import { UserProfile } from './types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

type AuthError = string | null

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('atm_token'))
  const [user, setUser] = useState<UserProfile | null>(null)
  const [error, setError] = useState<AuthError>(null)

  const headers = token ? { headers: { Authorization: `Bearer ${token}` } } : undefined

  const loadProfile = async (authToken: string) => {
    try {
      const res = await axios.get(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${authToken}` } })
      setUser(res.data)
    } catch (err) {
      console.error(err)
      setError('Unable to load profile. Please login again.')
      setToken(null)
      localStorage.removeItem('atm_token')
    }
  }

  useEffect(() => {
    if (token) loadProfile(token)
  }, [token])

  const handleLogin = async (email: string, password: string) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password })
      const newToken = res.data.access_token
      setToken(newToken)
      localStorage.setItem('atm_token', newToken)
      loadProfile(newToken)
      setError(null)
    } catch (err) {
      setError('Login failed. Please check your email and password.')
    }
  }

  const handleSignup = async (payload: Record<string, any>) => {
    try {
      await axios.post(`${API_URL}/auth/signup`, payload)
      setError(null)
      handleLogin(payload.email, payload.password)
    } catch (err) {
      setError('Signup failed. Email may already exist or input is invalid.')
    }
  }

  const handleLogout = () => {
    setToken(null)
    setUser(null)
    setError(null)
    localStorage.removeItem('atm_token')
  }

  return token && user ? (
    <Dashboard user={user} token={token} onLogout={handleLogout} />
  ) : (
    <LoginPage onLogin={handleLogin} onSignup={handleSignup} error={error || undefined} />
  )
}

export default App
