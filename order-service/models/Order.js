const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  recipeId: { type: String, required: true },
  recipeTitle: { type: String },
  userEmail: { type: String },
  address: { type: String },
  quantity: { type: Number, required: true, default: 1 },
  totalPrice: { type: Number, required: true },
  status: { type: String, default: 'placed' },
  // Payment info
  paid: { type: Boolean, default: false },
  paymentInfo: {
    method: { type: String },
    transactionId: { type: String },
    paidAt: { type: Date }
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
