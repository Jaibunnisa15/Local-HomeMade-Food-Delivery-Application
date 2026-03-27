require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const USER = 'http://localhost:5001';
const RECIPE = 'http://localhost:5002';
const ORDER = 'http://localhost:5003';

// 🔥 FIXED FUNCTION
const forwardRequest = async (baseUrl, req, res, prefix) => {
  try {
    // Keep the full original path including prefix (e.g., /api/recipes)
    const path = req.originalUrl;

    const config = {
      method: req.method,
      url: baseUrl + path,
      headers: { ...req.headers }
    };

    delete config.headers.host;

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      config.data = req.body;
    }

    const response = await axios(config);
    res.status(response.status).json(response.data);

  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      console.error('Gateway Error:', error.message);
      res.status(500).json({ message: 'Backend Unreachable' });
    }
  }
};

// ✅ CORRECT ROUTES
app.use('/api/users', (req, res) =>
  forwardRequest(USER, req, res, '/api/users')
);

app.use('/api/recipes', (req, res) =>
  forwardRequest(RECIPE, req, res, '/api/recipes')
);

app.use('/api/orders', (req, res) =>
  forwardRequest(ORDER, req, res, '/api/orders')
);

app.listen(4000, () => {
  console.log('API Gateway running on http://localhost:4000');
});