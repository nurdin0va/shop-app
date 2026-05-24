const router = require('express').Router()
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController')
const { verifyToken, requireAdmin } = require('../middleware/auth')

router.get('/', getProducts)
router.get('/:id', getProduct)
router.post('/', verifyToken, requireAdmin, createProduct)
router.put('/:id', verifyToken, requireAdmin, updateProduct)
router.delete('/:id', verifyToken, requireAdmin, deleteProduct)

module.exports = router
