process.env.JWT_SECRET = 'testsecret'
const request = require('supertest')
const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')
const app = require('../index')
const User = require('../models/User')
const Product = require('../models/Product')

let mongod, adminToken, userToken

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri())

  const adminRes = await request(app).post('/api/auth/register')
    .send({ name: 'Admin', email: 'admin@test.com', password: 'pass123' })
  adminToken = adminRes.body.token
  await User.findOneAndUpdate({ email: 'admin@test.com' }, { role: 'admin' })

  const userRes = await request(app).post('/api/auth/register')
    .send({ name: 'User', email: 'user@test.com', password: 'pass123' })
  userToken = userRes.body.token
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

afterEach(async () => {
  await Product.deleteMany({})
})

describe('Products', () => {
  it('GET /api/products returns empty products array', async () => {
    const res = await request(app).get('/api/products')
    expect(res.statusCode).toBe(200)
    expect(res.body.products).toEqual([])
  })

  it('POST /api/products creates product (admin only)', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Shoes', description: 'Nice shoes', price: 99.99, category: 'footwear', stock: 10 })
    expect(res.statusCode).toBe(201)
    expect(res.body.title).toBe('Shoes')
  })

  it('POST /api/products returns 403 for regular user', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ title: 'Shoes', description: 'Nice', price: 99, category: 'footwear', stock: 10 })
    expect(res.statusCode).toBe(403)
  })

  it('GET /api/products/:id returns product', async () => {
    const product = await Product.create({ title: 'Hat', description: 'Nice hat', price: 29, category: 'accessories', stock: 5 })
    const res = await request(app).get(`/api/products/${product._id}`)
    expect(res.statusCode).toBe(200)
    expect(res.body.title).toBe('Hat')
  })

  it('DELETE /api/products/:id deletes product (admin only)', async () => {
    const product = await Product.create({ title: 'Bag', description: 'Nice bag', price: 49, category: 'bags', stock: 3 })
    const res = await request(app)
      .delete(`/api/products/${product._id}`)
      .set('Authorization', `Bearer ${adminToken}`)
    expect(res.statusCode).toBe(200)
    const found = await Product.findById(product._id)
    expect(found).toBeNull()
  })
})
