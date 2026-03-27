Order Service

Features
- Place order
- Get orders by user

Setup
1. Copy `.env.example` to `.env` and adjust `MONGO_URI` and `NOTIFICATION_SERVICE_URL`.
2. Install deps:

   npm install

3. Run:

   npm run dev

API
- POST /api/orders
  Body: { userId, recipeId, quantity, total, address }
- GET /api/orders/:userId

Notes
- On order creation the service attempts to POST to the Notification Service `/notify` endpoint.
- Uses MongoDB via `config/db.js` with mongoose.
