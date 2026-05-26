import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useCartStore } from '../store/cartStore'
import { useCreateOrder, useCreatePaymentIntent } from '../hooks/useOrders'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

function CheckoutForm() {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()
  const { items, total, clear } = useCartStore()
  const createOrder = useCreateOrder()
  const createPI = useCreatePaymentIntent()
  const [address, setAddress] = useState({ street: '', city: '', country: '', zip: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!stripe || !elements) return
    setLoading(true)
    setError('')
    try {
      const { clientSecret } = await createPI.mutateAsync(Math.round(total() * 100))
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: elements.getElement(CardElement) },
      })
      if (result.error) { setError(result.error.message); return }
      await createOrder.mutateAsync({
        items: items.map(i => ({ product: i._id, qty: i.qty, price: i.price })),
        total: total(),
        stripePaymentId: result.paymentIntent.id,
        address,
      })
      clear()
      navigate('/orders')
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="font-semibold text-lg">Shipping Address</h2>
      {['street', 'city', 'country', 'zip'].map(field => (
        <input key={field} type="text" placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          aria-label={field.charAt(0).toUpperCase() + field.slice(1)}
          value={address[field]} onChange={e => setAddress(p => ({ ...p, [field]: e.target.value }))}
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black" required />
      ))}
      <h2 className="font-semibold text-lg pt-2">Card Details</h2>
      <div className="border border-gray-200 rounded-lg p-4">
        <CardElement options={{ style: { base: { fontSize: '14px' } } }} />
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button type="submit" disabled={loading || !stripe}
        className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-900 disabled:opacity-50">
        {loading ? 'Processing...' : `Pay $${total().toFixed(2)}`}
      </button>
    </form>
  )
}

export default function CheckoutPage() {
  const { items, total } = useCartStore()

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
      <div>
        <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
        <div className="bg-gray-50 rounded-2xl p-6 space-y-3">
          {items.map(i => (
            <div key={i._id} className="flex justify-between text-sm">
              <span>{i.title} × {i.qty}</span>
              <span>${i.price != null ? (Number(i.price) * i.qty).toFixed(2) : 'N/A'}</span>
            </div>
          ))}
          <div className="border-t pt-3 flex justify-between font-bold">
            <span>Total</span>
            <span>${total().toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
