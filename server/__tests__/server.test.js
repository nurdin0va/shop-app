process.env.JWT_SECRET = 'testsecret'

jest.setTimeout(60000)

const request = require('supertest')
const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')
const app = require('../index')

let mongod

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri())
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

afterEach(async () => {
  const collections = mongoose.connection.collections
  for (const key in collections) {
    await collections[key].deleteMany({})
  }
})

describe('Server', () => {
  it('GET /api/health returns 200', async () => {
    const res = await request(app).get('/api/health')
    expect(res.statusCode).toBe(200)
    expect(res.body.ok).toBe(true)
  })
})

describe('Auth', () => {
  it('POST /api/auth/register creates user and returns token', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test User', email: 'test@example.com', password: 'password123' })
    expect(res.statusCode).toBe(201)
    expect(res.body.token).toBeDefined()
    expect(res.body.user.email).toBe('test@example.com')
  })

  it('POST /api/auth/register fails on duplicate email', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test', email: 'dup@example.com', password: 'pass123' })
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test', email: 'dup@example.com', password: 'pass123' })
    expect(res.statusCode).toBe(400)
  })

  it('POST /api/auth/login returns token for valid credentials', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({ name: 'Login Test', email: 'login@example.com', password: 'pass123' })
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@example.com', password: 'pass123' })
    expect(res.statusCode).toBe(200)
    expect(res.body.token).toBeDefined()
  })

  it('POST /api/auth/login returns 401 for wrong password', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({ name: 'Login Test', email: 'login@example.com', password: 'pass123' })
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@example.com', password: 'wrong' })
    expect(res.statusCode).toBe(401)
  })
})
