import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useCartStore } from '../../store/cartStore'

export default function Navbar() {
  const { user, logout } = useAuthStore()
  const items = useCartStore(s => s.items)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-gray-900">ShopApp</Link>
        <div className="flex items-center gap-6">
          <Link to="/products" className="text-gray-600 hover:text-gray-900">Products</Link>
          <Link to="/cart" className="relative text-gray-600 hover:text-gray-900">
            Cart
            {items.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {items.reduce((sum, i) => sum + i.qty, 0)}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link to="/orders" className="text-gray-600 hover:text-gray-900">Orders</Link>
              <Link to="/profile" className="text-gray-600 hover:text-gray-900">{user.name}</Link>
              {user.role === 'admin' && (
                <Link to="/admin/products" className="text-blue-600 font-medium">Admin</Link>
              )}
              <button onClick={handleLogout} className="text-red-500 hover:text-red-700">Logout</button>
            </>
          ) : (
            <Link to="/login" className="bg-black text-white px-4 py-2 rounded-lg text-sm">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
