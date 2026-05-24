const router = require('express').Router()
const { register, login } = require('../controllers/authController')
const passport = require('../config/passport')
const { signToken } = require('../controllers/authController')

router.post('/register', register)
router.post('/login', login)

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }))

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: `${process.env.CLIENT_URL}/login`, session: false }),
  (req, res) => {
    const token = signToken(req.user._id)
    res.redirect(`${process.env.CLIENT_URL}/auth/callback#token=${token}`)
  }
)

module.exports = router
