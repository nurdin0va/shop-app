import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { getProfile } from '../api/users.api'

export default function AuthCallbackPage() {
  const { setAuth, logout } = useAuthStore()
  const navigate = useNavigate()
  const [error, setError] = useState(false)

  useEffect(() => {
    const hash = window.location.hash
    const token = new URLSearchParams(hash.slice(1)).get('token')
    window.history.replaceState(null, '', window.location.pathname)
    if (!token) { navigate('/login'); return }
    useAuthStore.setState({ token })
    getProfile()
      .then(user => {
        setAuth(user, token)
        navigate('/')
      })
      .catch(() => {
        logout()
        setError(true)
      })
  }, [navigate, setAuth])

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">Sign in failed. Please try again.</p>
        <button onClick={() => navigate('/login')} className="text-sm underline">Back to login</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">Signing in...</p>
    </div>
  )
}
