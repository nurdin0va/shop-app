import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { updateProfile } from '../api/users.api'
import { useAuthStore } from '../store/authStore'

export default function ProfilePage() {
  const { user, setAuth, logout, token } = useAuthStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' })
  const [saved, setSaved] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (updated) => {
      setAuth(updated, token)
      setSaved(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setSaved(false), 2000)
    },
  })

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>
      <div className="bg-white border border-gray-100 rounded-2xl p-8 space-y-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
            {user?.avatar
              ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              : <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-gray-400">{user?.name?.[0]}</div>
            }
          </div>
          <div>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>
        <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
          placeholder="Full name" aria-label="Full name"
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
        <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
          placeholder="Email" aria-label="Email"
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
        <button onClick={() => mutation.mutate(form)} disabled={mutation.isPending}
          className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${saved ? 'bg-green-500 text-white' : 'bg-black text-white hover:bg-gray-900'} disabled:opacity-50`}>
          {saved ? '✓ Saved' : mutation.isPending ? 'Saving...' : 'Save Changes'}
        </button>
        <button onClick={handleLogout}
          className="w-full py-3 rounded-xl font-semibold text-sm border border-red-200 text-red-500 hover:bg-red-50 transition-colors">
          Sign Out
        </button>
      </div>
    </div>
  )
}
