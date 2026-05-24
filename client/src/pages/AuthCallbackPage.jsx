import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { getProfile } from '../api/users.api'

export default function AuthCallbackPage() {
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    const hash = window.location.hash
    const token = new URLSearchParams(hash.slice(1)).get('token')
    if (!token) return navigate('/login')
    useAuthStore.setState({ token })
    getProfile()
      .then(user => {
        setAuth(user, token)
        navigate('/')
      })
      .catch(() => navigate('/login'))
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">Signing in...</p>
    </div>
  )
}
