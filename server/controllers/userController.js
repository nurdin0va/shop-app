const User = require('../models/User')

const getProfile = async (req, res, next) => {
  try {
    res.json(req.user)
  } catch (err) { next(err) }
}

const updateProfile = async (req, res, next) => {
  try {
    const { name, email, avatar } = req.body
    if (!name && !email && !avatar) {
      return res.status(400).json({ message: 'Provide at least one field to update' })
    }
    const update = {}
    if (name) update.name = name
    if (email) update.email = email
    if (avatar) update.avatar = avatar
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: update },
      { new: true, runValidators: true }
    ).select('-password')
    res.json(user)
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Email already in use' })
    next(err)
  }
}

module.exports = { getProfile, updateProfile }
