process.env.JWT_SECRET = 'testsecret'
process.env.STRIPE_SECRET_KEY = 'sk_test_4eC39HqLyjWDarjtT1zdp7dc'

// Mock stripe so tests don't make real API calls
jest.mock('stripe', () => {
  return jest.fn(() => ({
    paymentIntents: {
      create: jest.fn().mockResolvedValue({ client_secret: 'pi_test_mock_secret' }),
      retrieve: jest.fn().mockResolvedValue({ status: 'succeeded' }),
    },
  }))
})

const request = require('supertest')
const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')
const app = require('../index')
let mongod, userToken

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri())
  const res = await request(app).post('/api/auth/register')
    .send({ name: 'Buyer', email: 'buyer@test.com', password: 'pass123' })
  userToken = res.body.token
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

describe('Orders', () => {
  it('GET /api/orders requires auth', async () => {
    const res = await request(app).get('/api/orders')
    expect(res.statusCode).toBe(401)
  })

  it('GET /api/orders returns empty for new user', async () => {
    const res = await request(app)
      .get('/api/orders')
      .set('Authorization', `Bearer ${userToken}`)
    expect(res.statusCode).toBe(200)
    expect(res.body).toEqual([])
  })

  it('POST /api/orders/create-payment-intent returns clientSecret', async () => {
    const res = await request(app)
      .post('/api/orders/create-payment-intent')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ amount: 5000 })
    expect(res.statusCode).toBe(200)
    expect(res.body.clientSecret).toBeDefined()
  })
})
