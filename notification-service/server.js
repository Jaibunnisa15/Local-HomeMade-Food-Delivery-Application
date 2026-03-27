require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5004;

app.post('/notify', (req, res) => {
  const payload = req.body;
  console.log('Notification received:', JSON.stringify(payload, null, 2));
  // Simulate sending notification (email/SMS) by logging
  if (payload && payload.type === 'order_created' && payload.order) {
    console.log(`Notify: New order ${payload.order._id} placed by ${payload.order.userId}`);
  }
  res.json({ success: true });
});

app.get('/health', (req, res) => res.json({ success: true, service: 'notification' }));

app.listen(PORT, () => {
  console.log(`Notification Service running on http://localhost:${PORT}`);
});
