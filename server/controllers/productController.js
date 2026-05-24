const Product = require('../models/Product')
const mongoose = require('mongoose')

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

const getProducts = async (req, res, next) => {
  try {
    const { category, sort, search, page = 1, limit = 12 } = req.query
    const safeLimit = Math.min(Math.max(Number(limit), 1), 100)
    const safePage = Math.max(Number(page), 1)
    const filter = {}
    if (category) filter.category = category
    if (search) filter.title = { $regex: search, $options: 'i' }
    const sortObj = sort === 'price_asc' ? { price: 1 }
      : sort === 'price_desc' ? { price: -1 }
      : sort === 'rating' ? { 'rating.avg': -1 }
      : { createdAt: -1 }
    const skip = (safePage - 1) * safeLimit
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortObj).skip(skip).limit(safeLimit),
      Product.countDocuments(filter),
    ])
    res.json({ products, total, page: safePage, pages: Math.ceil(total / safeLimit) })
  } catch (err) { next(err) }
}

const getProduct = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(404).json({ message: 'Product not found' })
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) { next(err) }
}

const createProduct = async (req, res, next) => {
  try {
    const { title, description, price, images, category, stock } = req.body
    const product = await Product.create({ title, description, price, images, category, stock })
    res.status(201).json(product)
  } catch (err) { next(err) }
}

const updateProduct = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(404).json({ message: 'Product not found' })
    const { title, description, price, images, category, stock } = req.body
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { title, description, price, images, category, stock },
      { new: true, runValidators: true }
    )
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) { next(err) }
}

const deleteProduct = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(404).json({ message: 'Product not found' })
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Product deleted' })
  } catch (err) { next(err) }
}

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct }
