const mongoose = require('mongoose');
const Order = require('./models/Order');

async function testUpdate() {
  try {
    const uri = 'mongodb://127.0.0.1:27017/ordersDB';
    await mongoose.connect(uri);
    
    // Find an unpaid order
    const order = await Order.findOne({ paid: false });
    if (!order) {
      console.log('No unpaid orders found');
      process.exit(0);
    }
    
    console.log('Testing update for order:', order._id);
    
    // Simulate the logic in updateOrderStatus
    const status = 'delivered';
    const updateData = { status };
    if (status.toLowerCase() === 'delivered') updateData.paid = true;
    
    const updatedOrder = await Order.findByIdAndUpdate(order._id, updateData, { new: true });
    console.log('Updated Order:', JSON.stringify({
      id: updatedOrder._id,
      status: updatedOrder.status,
      paid: updatedOrder.paid
    }, null, 2));
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

testUpdate();
