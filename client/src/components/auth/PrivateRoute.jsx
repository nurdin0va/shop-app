import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export default function PrivateRoute({ children }) {
  const token = useAuthStore(s => s.token)
  const user = useAuthStore(s => s.user)
  return (token && user) ? children : <Navigate to="/login" replace />
}
