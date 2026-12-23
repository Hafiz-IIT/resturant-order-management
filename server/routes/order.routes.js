const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const requireAdmin = require('../middleware/requireAdmin');

router.get('/', requireAdmin, orderController.getAllOrders);
router.post('/', orderController.createOrder);
router.patch('/:id/status', requireAdmin, orderController.updateOrderStatus);

module.exports = router;
