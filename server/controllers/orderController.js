const Order = require('../models/Order')

const getStripe = () => require('stripe')(process.env.STRIPE_SECRET_KEY)

const createPaymentIntent = async (req, res, next) => {
  try {
    const { amount } = req.body
    if (!amount || amount < 50) return res.status(400).json({ message: 'Amount must be at least 50 cents' })
    const stripe = getStripe()
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount),
      currency: 'usd',
    })
    res.json({ clientSecret: paymentIntent.client_secret })
  } catch (err) { next(err) }
}

const createOrder = async (req, res, next) => {
  try {
    const { items, total, stripePaymentId, address } = req.body
    if (!items?.length) return res.status(400).json({ message: 'Order must have at least one item' })
    const order = await Order.create({
      user: req.user._id,
      items,
      total,
      stripePaymentId,
      address,
      status: 'paid',
    })
    res.status(201).json(order)
  } catch (err) { next(err) }
}

const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'title images price')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) { next(err) }
}

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('items.product', 'title')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) { next(err) }
}

const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const allowed = ['pending', 'paid', 'shipped', 'delivered']
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' })
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (err) { next(err) }
}

module.exports = { createPaymentIntent, createOrder, getUserOrders, getAllOrders, updateOrderStatus }
