LOCAL HOMEMADE FOOD MARKETPLACE (MINI SWIGGY)
==============================================

PROJECT OVERVIEW
----------------
This is a microservices-based food marketplace application.

SERVICES & PORTS
----------------
- API Gateway: Port 4000
- User Service: Port 5001
- Recipe Service: Port 5002
- Order Service: Port 5003
- Notification Service: Port 5004
- Frontend (React): Port 5173 (Default Vite)

ADMIN ACCESS
------------
Email: admin@example.com
Password: admin123

HOW TO RUN
----------
1. Ensure MongoDB is running on localhost:27017.
2. In each folder (api-gateway, user-service, recipe-service, order-service, frontend):
   - Run 'npm install'
   - Run 'npm start' (or 'npm run dev' for frontend)

RECENT FIXES
------------
- Fixed "Edit Food" button in Admin Dashboard.
- Added input fields for title, price, and description in Edit mode.
- Improved UI aesthetics for the recipe management list.

LICENSE
-------
MIT
