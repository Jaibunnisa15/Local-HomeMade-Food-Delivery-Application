const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcrypt');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/usersDB';

async function resetPassword() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    
    const email = 'admin@example.com';
    const newPassword = 'admin123';
    const hashed = await bcrypt.hash(newPassword, 10);
    
    const result = await User.findOneAndUpdate(
      { email },
      { password: hashed, role: 'admin' },
      { new: true }
    );
    
    if (result) {
      console.log(`Password reset successful for ${email}. New password: ${newPassword}`);
    } else {
      console.log(`User ${email} not found. Creating new admin.`);
      await User.create({ name: 'Admin User', email, password: hashed, role: 'admin' });
      console.log(`New admin created: ${email} / ${newPassword}`);
    }
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

resetPassword();
