const express = require('express');
const { createProduct, getAllProducts } = require('../controllers/product.controller');
const authMiddleWare = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const router = express.Router();

router.post('/create', authMiddleWare, authorize('seller'), createProduct);
router.get('/all', getAllProducts);

module.exports = router;
