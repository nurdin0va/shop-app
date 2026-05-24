process.env.JWT_SECRET = 'testsecret'
const request = require('supertest')
const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')
const app = require('../index')

let mongod, token

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  await mongoose.connect(mongod.getUri())
  const res = await request(app).post('/api/auth/register')
    .send({ name: 'Profile User', email: 'profile@test.com', password: 'pass123' })
  token = res.body.token
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

describe('User Profile', () => {
  it('GET /api/users/profile requires auth', async () => {
    const res = await request(app).get('/api/users/profile')
    expect(res.statusCode).toBe(401)
  })

  it('GET /api/users/profile returns user data', async () => {
    const res = await request(app)
      .get('/api/users/profile')
      .set('Authorization', `Bearer ${token}`)
    expect(res.statusCode).toBe(200)
    expect(res.body.email).toBe('profile@test.com')
    expect(res.body.password).toBeUndefined()
  })

  it('PUT /api/users/profile updates name', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Name' })
    expect(res.statusCode).toBe(200)
    expect(res.body.name).toBe('Updated Name')
    expect(res.body.password).toBeUndefined()
  })

  it('PUT /api/users/profile returns 400 with no fields', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({})
    expect(res.statusCode).toBe(400)
  })

  it('PUT /api/users/profile returns 401 without token', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .send({ name: 'Test' })
    expect(res.statusCode).toBe(401)
  })
})
