import { useOrders } from '../hooks/useOrders'
import OrderCard from '../components/ui/OrderCard'
import Spinner from '../components/ui/Spinner'

export default function OrdersPage() {
  const { data: orders, isLoading } = useOrders()

  if (isLoading) return <Spinner />

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Orders</h1>
      {orders?.length === 0 ? (
        <p className="text-center text-gray-400 py-20">No orders yet</p>
      ) : (
        <div className="space-y-4">
          {orders?.map(o => <OrderCard key={o._id} order={o} />)}
        </div>
      )}
    </div>
  )
}
