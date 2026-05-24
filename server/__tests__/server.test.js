const request = require('supertest')
const app = require('../index')

describe('Server', () => {
  it('GET /api/health returns 200', async () => {
    const res = await request(app).get('/api/health')
    expect(res.statusCode).toBe(200)
    expect(res.body.ok).toBe(true)
  })
})
