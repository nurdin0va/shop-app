const Order = require('../models/Order')
const Product = require('../models/Product')
const mongoose = require('mongoose')

let stripeInstance = null
const getStripe = () => {
  if (!stripeInstance) stripeInstance = require('stripe')(process.env.STRIPE_SECRET_KEY)
  return stripeInstance
}

const createPaymentIntent = async (req, res, next) => {
  try {
    const { amount } = req.body
    if (!amount || amount < 50) return res.status(400).json({ message: 'Amount must be at least 50 cents' })
    const paymentIntent = await getStripe().paymentIntents.create({
      amount: Math.round(amount),
      currency: 'usd',
    })
    res.json({ clientSecret: paymentIntent.client_secret })
  } catch (err) { next(err) }
}

const createOrder = async (req, res, next) => {
  try {
    const { items, stripePaymentId, address } = req.body
    if (!items?.length) return res.status(400).json({ message: 'Order must have at least one item' })
    if (!stripePaymentId) return res.status(400).json({ message: 'stripePaymentId is required' })

    // Verify Stripe payment succeeded
    const paymentIntent = await getStripe().paymentIntents.retrieve(stripePaymentId)
    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ message: 'Payment has not succeeded' })
    }

    // Look up real prices from DB
    const productIds = items.map(i => i.product)
    const products = await Product.find({ _id: { $in: productIds } }).select('price')
    const priceMap = Object.fromEntries(products.map(p => [p._id.toString(), p.price]))

    const verifiedItems = items.map(item => {
      const serverPrice = priceMap[item.product?.toString()]
      if (!serverPrice) throw Object.assign(new Error(`Product ${item.product} not found`), { status: 400 })
      return { product: item.product, qty: item.qty, price: serverPrice }
    })

    const total = verifiedItems.reduce((sum, i) => sum + i.price * i.qty, 0)

    const order = await Order.create({
      user: req.user._id,
      items: verifiedItems,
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
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (err) { next(err) }
}

module.exports = { createPaymentIntent, createOrder, getUserOrders, getAllOrders, updateOrderStatus }
