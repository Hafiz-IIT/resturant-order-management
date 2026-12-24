const Order = require('../models/order.model');
const { validateOrderPayload } = require('../utils/requestValidation');

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find();
    return res.json(orders);
  } catch (error) {
    return next(error);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    const validation = validateOrderPayload(req.body);
    if (validation.error) return res.status(400).json({ error: validation.error });
    const order = new Order(validation.value);
    await order.save();
    return res.status(201).json(order);
  } catch (error) {
    return next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (typeof status !== 'string' || !status.trim() || status.trim().length > 40) {
      return res.status(400).json({ error: 'A non-empty status is required' });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: status.trim() },
      { new: true, runValidators: true }
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    return res.json(order);
  } catch (error) {
    if (error.name === 'CastError') return res.status(400).json({ error: 'Invalid order id' });
    return next(error);
  }
};
