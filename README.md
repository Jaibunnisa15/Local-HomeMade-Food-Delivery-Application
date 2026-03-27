# Local Homemade Food Marketplace (Mini Swiggy)

This monorepo contains a premium microservices-based Local Homemade Food Marketplace application. Each service is independent and communicates via an API Gateway.

## 🚀 Services Architecture

- **api-gateway** (Port 4000): Central entry point for all frontend requests.
- **user-service** (Port 5001): Handles authentication, registration, and user management (JWT-based).
- **recipe-service** (Port 5002): Manages food recipes, dish listings, and reviews.
- **order-service** (Port 5003): Handles the ordering process and order history.
- **notification-service** (Port 5004): (Simulated) Handles user notifications.
- **frontend** (React + Vite): Modern, glassmorphic UI for buyers and admins.

## 🔑 Admin Credentials (Development)

To access the admin dashboard (`/admin`), use the following credentials:
- **Email**: `admin@example.com`
- **Password**: `admin123`

*Note: You can reset or create this admin by running `node reset_admin.js` in the `user-service` directory.*

## 🛠️ Quickstart

1.  **MongoDB**: Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017`.
2.  **Install & Configure**: For each service, run `npm install`.
3.  **Run Services**: In separate terminals, run `npm start` (or `npm run dev` for frontend) in each service directory:
    - `user-service`, `recipe-service`, `order-service`, `api-gateway`, `frontend`.

## ✨ Recent Updates

- **Admin Recipe Management**: Fixed an issue where recipes couldn't be edited. Added a modern, inline editing interface in the admin dashboard.
- **UI Enhancement**: Improved the "All Recipes" list with a more premium, card-based design and smooth interactions.

## 📑 Testing

- Postman collection: `postman_local_api_collection.json`
- Postman environment: `postman_local_api_environment.json`

---
License: MIT
