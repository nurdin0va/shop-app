import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

export default function CartPage() {
  const { items, removeItem, updateQty, total, clear } = useCartStore()

  if (items.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <p className="text-5xl mb-4">🛒</p>
      <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
      <Link to="/products" className="text-sm text-gray-500 underline">Continue shopping</Link>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      <div className="space-y-4 mb-8">
        {items.map(item => (
          <div key={item._id} className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4">
            <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
              {item.images?.[0]
                ? <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center text-gray-300">📦</div>
              }
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">{item.title}</p>
              <p className="text-gray-500 text-sm">${item.price != null ? Number(item.price).toFixed(2) : 'N/A'} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button aria-label="Decrease quantity" onClick={() => updateQty(item._id, item.qty - 1)} className="w-8 h-8 border rounded-lg text-lg hover:bg-gray-50">-</button>
              <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
              <button aria-label="Increase quantity" onClick={() => updateQty(item._id, item.qty + 1)} className="w-8 h-8 border rounded-lg text-lg hover:bg-gray-50">+</button>
            </div>
            <p className="font-bold text-sm w-16 text-right">${item.price != null ? (Number(item.price) * item.qty).toFixed(2) : 'N/A'}</p>
            <button aria-label={`Remove ${item.title} from cart`} onClick={() => removeItem(item._id)} className="text-gray-400 hover:text-red-500 ml-2">✕</button>
          </div>
        ))}
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600">Total</span>
          <span className="text-2xl font-bold">${total().toFixed(2)}</span>
        </div>
        <Link to="/checkout" className="block w-full text-center bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-900">
          Proceed to Checkout
        </Link>
        <button onClick={clear} className="mt-3 w-full text-sm text-gray-400 hover:text-red-500">Clear cart</button>
      </div>
    </div>
  )
}
