const router = require('express').Router()
const { createPaymentIntent, createOrder, getUserOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController')
const { verifyToken, requireAdmin } = require('../middleware/auth')

router.post('/create-payment-intent', verifyToken, createPaymentIntent)
router.post('/', verifyToken, createOrder)
router.get('/', verifyToken, getUserOrders)
router.get('/all', verifyToken, requireAdmin, getAllOrders)
router.put('/:id/status', verifyToken, requireAdmin, updateOrderStatus)

module.exports = router
