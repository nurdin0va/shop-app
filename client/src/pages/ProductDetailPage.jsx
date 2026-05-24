import { useParams } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { useProduct } from '../hooks/useProducts'
import { useCartStore } from '../store/cartStore'
import Spinner from '../components/ui/Spinner'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { data: product, isLoading } = useProduct(id)
  const addItem = useCartStore(s => s.addItem)
  const [added, setAdded] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  if (isLoading) return <Spinner />
  if (!product) return <div className="text-center py-20 text-gray-400">Product not found</div>

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
          {product.images?.[0]
            ? <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
            : <div className="w-full h-full flex items-center justify-center text-gray-200 text-8xl">📦</div>
          }
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm text-gray-400 capitalize mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
          <p className="text-4xl font-bold mb-2">${product.price != null ? Number(product.price).toFixed(2) : 'N/A'}</p>
          <p className="text-sm text-gray-400 mb-8">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            className={`py-4 rounded-xl font-semibold text-sm transition-all ${
              added ? 'bg-green-500 text-white' : 'bg-black text-white hover:bg-gray-800'
            } disabled:opacity-40`}
          >
            {added ? <><span aria-hidden="true">✓</span> Added to cart</> : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
