const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ordersDB';
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Order Service: MongoDB connected');
  } catch (err) {
    console.error('Order Service: MongoDB connection error', err.message || err);
    throw err;
  }
};
