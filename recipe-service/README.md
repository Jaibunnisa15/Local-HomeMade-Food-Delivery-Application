Recipe Service

Features
- Add recipe
- Get all recipes
- Get recipe by ID

Setup
1. Copy `.env.example` to `.env` and adjust `MONGO_URI`.
2. Install deps:

   npm install

3. Run:

   npm run dev

API
- POST /api/recipes
  Body: { title, description, price, image, createdBy }
- GET /api/recipes
- GET /api/recipes/:id

Notes
- Uses MongoDB via `config/db.js` with mongoose.
- All responses are JSON with `success` flag.
