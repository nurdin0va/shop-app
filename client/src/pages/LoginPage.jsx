import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { login } from '../api/auth.api'
import { useAuthStore } from '../store/authStore'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setAuth(data.user, data.token)
      navigate('/')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    mutation.mutate(form)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6">Sign In</h1>
        {mutation.isError && (
          <p className="text-red-500 text-sm mb-4">{mutation.error.response?.data?.message || 'Login failed'}</p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-black text-white py-3 rounded-lg text-sm font-medium hover:bg-gray-900 disabled:opacity-50"
          >
            {mutation.isPending ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <a
          href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/google`}
          className="mt-3 w-full flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-3 text-sm hover:bg-gray-50"
        >
          Continue with Google
        </a>
        <p className="text-center text-sm text-gray-500 mt-4">
          No account? <Link to="/register" className="text-black font-medium">Register</Link>
        </p>
      </div>
    </div>
  )
}
