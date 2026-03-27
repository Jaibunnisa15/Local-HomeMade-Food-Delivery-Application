require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5003;

(async () => {
  try {
    await connectDB();
    app.use('/api/orders', orderRoutes);

    app.use((err, req, res, next) => {
      console.error('Unhandled error in Order Service:', err);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    });

    app.listen(PORT, () => {
      console.log(`Order Service running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start Order Service:', err);
    process.exit(1);
  }
})();
