require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5002;

(async () => {
  try {
    await connectDB();
    app.use('/api/recipes', recipeRoutes);
    app.use('/api/admin', adminRoutes);

    app.use((err, req, res, next) => {
      console.error('Unhandled error in Recipe Service:', err);
      res.status(500).json({ success: false, message: 'Internal Server Error' });
    });

    app.listen(PORT, () => {
      console.log(`Recipe Service running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start Recipe Service:', err);
    process.exit(1);
  }
})();
