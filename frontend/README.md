Frontend (React + Vite)

This is a minimal frontend that talks to the API Gateway at http://localhost:4000

Quick start

1. cd into the frontend folder

   npm install
   npm run dev

2. Edit `src/pages/Home.js` and `src/pages/Orders.js` and replace `PASTE_YOUR_USER_ID` with the `userId` you get after login (via Postman or API).

3. Open `http://localhost:5173` (port shown by Vite) and use the app.

Notes
- All API calls go to `http://localhost:4000` (API Gateway).
- The app is intentionally minimal to focus on the end-to-end flow.
