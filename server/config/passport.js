const passport = require('passport')
const User = require('../models/User')
const { signToken } = require('../controllers/authController')

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  const GoogleStrategy = require('passport-google-oauth20').Strategy
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails?.[0]?.value
      if (!email) return done(new Error('No email address returned from Google'))

      let user = await User.findOne({ googleId: profile.id })
      if (!user) {
        user = await User.findOne({ email })
        if (user) {
          user.googleId = profile.id
          await user.save()
        } else {
          user = await User.create({
            name: profile.displayName,
            email,
            googleId: profile.id,
            avatar: profile.photos?.[0]?.value || '',
          })
        }
      }
      done(null, user)
    } catch (err) { done(err) }
  }))
}

module.exports = passport
