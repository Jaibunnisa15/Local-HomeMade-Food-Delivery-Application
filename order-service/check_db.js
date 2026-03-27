const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  status: String,
  paid: Boolean
}, { strict: false });

const Order = mongoose.model('Order', OrderSchema);

async function check() {
  try {
    const uri = 'mongodb://127.0.0.1:27017/ordersDB';
    await mongoose.connect(uri);
    console.log('Connected to', uri);
    const orders = await Order.find({ status: 'delivered' }).sort({ updatedAt: -1 }).limit(10);
    console.log('Delivered Orders (last 10):', JSON.stringify(orders.map(o => ({ id: o._id, status: o.status, paid: o.paid, email: o.userEmail })), null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

check();
