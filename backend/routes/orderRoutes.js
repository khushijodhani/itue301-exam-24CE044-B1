const express = require('express');
const router = express.Router();
const authGuard = require('../middleware/authGuard');
const { createOrder, getOrders, updateOrderStatus } = require('../controllers/orderController');

// All order routes are protected
router.use(authGuard);

router.post('/', createOrder);
router.get('/', getOrders);
router.patch('/:id/status', updateOrderStatus);

module.exports = router;
