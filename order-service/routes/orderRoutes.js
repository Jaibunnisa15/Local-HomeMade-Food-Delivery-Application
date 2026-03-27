const express = require('express');
const router = express.Router();
const { placeOrder, getOrdersByUser, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const checkAuth = require('../middleware/checkAuth');
const checkAdmin = require('../middleware/checkAdmin');

// place order (any authenticated user)
router.post('/', checkAuth, placeOrder);

// get orders for a user (authenticated; user or admin)
router.get('/:userId', checkAuth, getOrdersByUser);

// admin: get all orders
router.get('/', checkAdmin, getAllOrders);

// admin: update order status
router.put('/:id/status', checkAdmin, updateOrderStatus);

module.exports = router;
