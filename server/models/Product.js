const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  images: [{ type: String }],
  category: { type: String, required: true },
  stock: { type: Number, default: 0, min: 0 },
  rating: {
    avg: { type: Number, default: 0 },
    count: { type: Number, default: 0 },
  },
}, { timestamps: true })

module.exports = mongoose.model('Product', productSchema)
