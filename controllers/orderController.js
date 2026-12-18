const Order = require('../models/order');

const createOrder = async (req, res) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user.id });
    res.status(201).json(order);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const getOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').populate('products.product', 'name price');
  res.json(orders);
};

const getOrderById = async (req, res) => {
  const o = await Order.findById(req.params.id).populate('products.product');
  if (!o) return res.status(404).json({ message: 'Order illai' });
  res.json(o);
};

const updateOrder = async (req, res) => {
  const o = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!o) return res.status(404).json({ message: 'Order illai' });
  res.json(o);
};

const deleteOrder = async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: 'Order deleted' });
};

module.exports = { createOrder, getOrders, getOrderById, updateOrder, deleteOrder };