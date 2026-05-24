// Stub — will be replaced in Task 2
const express = require('express')
const app = express()
app.get('/api/health', (req, res) => res.json({ ok: true }))
module.exports = app
