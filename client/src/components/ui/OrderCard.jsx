const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  paid: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
}

export default function OrderCard({ order }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Order #{order._id.slice(-8).toUpperCase()}</p>
          <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
          {order.status}
        </span>
      </div>
      <div className="space-y-2 mb-4">
        {order.items.map((item, i) => (
          <div key={i} className="flex justify-between text-sm">
            <span className="text-gray-700">{item.product?.title || 'Item'} × {item.qty}</span>
            <span className="text-gray-500">${item.price != null ? (Number(item.price) * item.qty).toFixed(2) : 'N/A'}</span>
          </div>
        ))}
      </div>
      <div className="border-t pt-3 flex justify-between font-bold">
        <span>Total</span>
        <span>${order.total != null ? Number(order.total).toFixed(2) : 'N/A'}</span>
      </div>
    </div>
  )
}
