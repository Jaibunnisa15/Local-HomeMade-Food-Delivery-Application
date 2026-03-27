require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ ROUTES HERE (OUTSIDE)
app.use('/api/users', userRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error in User Service:', err);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error'
  });
});

// Port
const PORT = process.env.PORT || 5001;

// ✅ CONNECT DB + START SERVER
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`User Service running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Failed to start User Service:', err);
})