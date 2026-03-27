const Order = require('../models/Order');
const axios = require('axios');

const NOTIF_SERVICE = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5004';

exports.placeOrder = async (req, res) => {
  try {
    const { userId, recipeId, recipeTitle, userEmail, quantity, total, address, paid, paymentMethod, transactionId } = req.body;
    if (!userId || !recipeId || quantity == null || total == null) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }

    const orderData = {
      userId,
      recipeId,
      recipeTitle,
      userEmail,
      address,
      quantity,
      totalPrice: total,
      status: 'placed',
      paid: !!paid,
      paymentInfo: paymentMethod || transactionId ? { method: paymentMethod, transactionId, paidAt: paid ? new Date() : undefined } : undefined
    };

    const order = await Order.create(orderData);

    // Trigger notification service (best-effort)
    try {
      await axios.post(`${NOTIF_SERVICE}/notify`, { type: 'order_created', order });
    } catch (err) {
      console.warn('Notification send failed:', err.message || err);
    }

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error('Place order error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getOrdersByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    // If the requester is not the user and not admin, forbid
    const requester = req.user || {};
    if (requester.id !== userId && requester.role !== 'admin') return res.status(403).json({ success: false, message: 'Access denied' });
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    console.error('Get all orders error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, paid } = req.body;
    if (!status) return res.status(400).json({ success: false, message: 'Missing status' });

    const updateData = { status };
    if (paid !== undefined) updateData.paid = !!paid;
    if (status.toLowerCase() === 'delivered') updateData.paid = true;

    console.log(`Updating order ${id}:`, updateData);
    const order = await Order.findByIdAndUpdate(id, updateData, { new: true });
    console.log(`Order ${id} updated:`, { status: order.status, paid: order.paid });

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
