import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ui/ProductCard'
import Spinner from '../components/ui/Spinner'

export default function HomePage() {
  const { data, isLoading } = useProducts({ limit: 8 })

  return (
    <div>
      <div className="bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Shop Smarter,<br />Live Better
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
            Curated products delivered fast. No fuss.
          </p>
          <Link to="/products"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
            Browse Products →
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-8">New Arrivals</h2>
        {isLoading ? <Spinner /> : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {data?.products?.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
            <div className="text-center mt-10">
              <Link to="/products" className="inline-flex items-center gap-2 border border-gray-200 px-6 py-3 rounded-xl text-sm font-medium hover:bg-gray-50">
                View all products →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
