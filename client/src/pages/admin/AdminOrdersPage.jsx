import { useAllOrders, useUpdateOrderStatus } from '../../hooks/useOrders'
import Spinner from '../../components/ui/Spinner'

const STATUSES = ['pending', 'paid', 'shipped', 'delivered']
const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  paid: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
}

export default function AdminOrdersPage() {
  const { data: orders, isLoading } = useAllOrders()
  const updateStatus = useUpdateOrderStatus()

  if (isLoading) return <Spinner />

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Admin — Orders</h1>
      <div className="space-y-4">
        {orders?.map(order => (
          <div key={order._id} className="bg-white border border-gray-100 rounded-2xl p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold text-sm">#{order._id.slice(-8).toUpperCase()}</p>
                <p className="text-xs text-gray-400">{order.user?.name} · {order.user?.email}</p>
                <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
                  {order.status}
                </span>
                <select
                  value={order.status}
                  aria-label={`Update status for order ${order._id.slice(-8).toUpperCase()}`}
                  onChange={e => updateStatus.mutate({ id: order._id, status: e.target.value })}
                  className="border border-gray-200 rounded-lg px-2 py-1 text-xs focus:outline-none"
                >
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="border-t pt-3 flex justify-between text-sm">
              <span className="text-gray-500">{order.items.length} item(s)</span>
              <span className="font-bold">${order.total != null ? Number(order.total).toFixed(2) : 'N/A'}</span>
            </div>
          </div>
        ))}
        {orders?.length === 0 && (
          <p className="text-center text-gray-400 py-20">No orders yet</p>
        )}
      </div>
    </div>
  )
}
