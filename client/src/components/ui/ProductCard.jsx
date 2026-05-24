import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'

export default function ProductCard({ product }) {
  const addItem = useCartStore(s => s.addItem)

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow group">
      <Link to={`/products/${product._id}`}>
        <div className="aspect-square bg-gray-100 overflow-hidden">
          {product.images?.[0]
            ? <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            : <div className="w-full h-full flex items-center justify-center text-gray-300 text-4xl">📦</div>
          }
        </div>
      </Link>
      <div className="p-4">
        <p className="text-xs text-gray-400 mb-1 capitalize">{product.category}</p>
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-gray-900 hover:underline line-clamp-1">{product.title}</h3>
        </Link>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold">${product.price != null ? Number(product.price).toFixed(2) : 'N/A'}</span>
          <button
            onClick={() => addItem(product)}
            aria-label={`Add ${product.title} to cart`}
            className="bg-black text-white text-xs px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}
