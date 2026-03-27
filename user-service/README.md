User Service

Features
- Register
- Login (JWT)

Setup
1. Copy `.env.example` to `.env` and adjust `MONGO_URI` and `JWT_SECRET`.
2. Install deps:

   npm install

3. Run:

   npm run dev

API
- POST /api/users/register
  Body: { name, email, password }
- POST /api/users/login
  Body: { email, password }

Notes
- Uses MongoDB via `config/db.js` with mongoose.
- Passwords are hashed with bcrypt.
- JWT token returned on login.
