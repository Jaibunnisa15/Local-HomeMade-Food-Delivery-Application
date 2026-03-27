API Gateway — Local Homemade Food Marketplace (Mini Swiggy but unique)

This gateway forwards requests to the microservices of the Local Homemade Food Marketplace (Mini Swiggy but unique):
- /api/users -> User Service (http://localhost:5001)
- /api/recipes -> Recipe Service (http://localhost:5002)
- /api/orders -> Order Service (http://localhost:5003)

Setup
1. Copy `.env.example` to `.env` and adjust URLs if needed.
2. Install dependencies:

   npm install

3. Run:

   npm run dev

Notes
- The gateway preserves method, headers and body when proxying.
- Centralized error handling returns JSON errors.
