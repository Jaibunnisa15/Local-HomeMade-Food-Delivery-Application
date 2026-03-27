Notification Service

This service simulates notifications by logging events to the console.

Endpoints
- POST /notify  — receives event payloads (e.g. { type: 'order_created', order })
- GET /health   — health check

Setup
1. Install deps: `npm install`
2. Run: `npm run dev`

Notes
- The Order Service calls `/notify` after creating an order; the Notification Service prints details to console.
