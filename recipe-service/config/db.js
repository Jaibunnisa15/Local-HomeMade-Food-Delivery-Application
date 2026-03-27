const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/recipesDB';
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Recipe Service: MongoDB connected');
  } catch (err) {
    console.error('Recipe Service: MongoDB connection error', err.message || err);
    throw err;
  }
};
