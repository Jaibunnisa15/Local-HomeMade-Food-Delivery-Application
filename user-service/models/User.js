const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' },
  address: { type: String, default: '' },
  paymentMethods: [{
    type: { type: String }, // e.g., 'card', 'upi'
    last4: { type: String },
    provider: { type: String }, // e.g., 'Visa', 'Mastercard'
    isDefault: { type: Boolean, default: false }
  }],
  // Favorites: array of recipe IDs (stored as strings or ObjectId)
  favorites: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
