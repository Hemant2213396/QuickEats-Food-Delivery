# QuickEats - Food Delivery

Full-stack food delivery application (Admin, Backend, Frontend).

This repository contains three projects in the workspace root:

- `admin/` - Admin panel (Vite + React) used to add/list food items and view orders.
- `backend/` - Node.js + Express backend that exposes REST APIs, connects to MongoDB, handles file uploads and payments (Stripe).
- `frontend/` - Customer-facing React app (Vite + React) used to browse menu, place orders and view order status.

## Table of contents

- Project structure
- Requirements
- Environment variables
- Setup & run (each part)
- Common issues & troubleshooting
- Useful commands
- Notes & next steps

## Project structure

Root folders:

- `admin/` - Admin UI (add/list foods, orders)
- `backend/` - Express server, controllers, models, routes
- `frontend/` - Customer UI

Key backend files:

- `backend/server.js` - express app entry
- `backend/config/db.js` - mongoose connection
- `backend/controllers/` - business logic for food, orders, users, cart
- `backend/routes/` - express routers
- `backend/models/` - mongoose models
- `backend/uploads/` - uploaded images

## Requirements

- Node.js v16+ (the project has been tested with Node.js 18+). Use the Node version manager of your choice.
- npm (bundled with Node.js) or yarn/pnpm
- MongoDB Atlas or local MongoDB instance
- Stripe account (for payments)

## Environment variables

Create a `.env` file inside `backend/` with the following variables:

```
PORT=4000
MONGO_URI="your_mongodb_connection_string"
JWT_SECRET="your_jwt_secret"
STRIPE_SECRET_KEY="sk_test_..."
FRONTEND_URL="http://localhost:5173"
```

Notes:
- `MONGO_URI` should be a valid MongoDB connection string (Atlas or local). If using Atlas, whitelist your IP in Network Access.
- `STRIPE_SECRET_KEY` is required only if you plan to use Stripe Checkout.
- Do not commit `.env` to source control.

## Setup & run

Open three terminals (or use a multiplexer). Each section below shows how to run Admin, Backend and Frontend.

1) Install dependencies (run in each project folder):

```powershell
cd admin
npm install

cd ..\backend
npm install

cd ..\frontend
npm install
```

2) Start the backend:

```powershell
cd backend
# ensure .env exists and contains MONGO_URI and others
npm run dev
```

3) Start the admin app:

```powershell
cd admin
npm run dev
# Vite will start on 5173 (or pick another free port if 5173 is busy)
```

4) Start the frontend app:

```powershell
cd frontend
npm run dev
```

## API endpoints (overview)

- `POST /api/user/register` - register user
- `POST /api/user/login` - login user (returns `token`)
- `POST /api/food/add` - add food (admin, multipart/form-data)
- `GET /api/food/list` - list all foods
- `POST /api/order/place` - place order (creates Stripe session if configured)
- `POST /api/order/userorders` - get orders for a user

Refer to `backend/routes` for the full list.

## Common issues & troubleshooting

- "MongoNetworkError: connect ETIMEDOUT":
  - Check `MONGO_URI` and network access in MongoDB Atlas. Whitelist your IP or allow `0.0.0.0/0` for quick testing.
  - Ensure internet connection.

- "ERR_MODULE_NOT_FOUND" when running server:
  - Node ESM requires explicit `.js` extension in local imports. Use `import foo from './foo.js'`.

- Toast/Notifications not showing in admin:
  - Ensure `<ToastContainer />` is rendered inside `admin/src/App.jsx`.

- Stripe not redirecting / not working:
  - Ensure `STRIPE_SECRET_KEY` is set in `backend/.env` and backend uses `stripe.checkout.sessions.create(...)`.
  - Backend should return `sessionUrl` (camelCase). Frontend should read `response.data.sessionUrl` and redirect the browser.

- `Each child in a list should have a unique "key" prop`:
  - Provide a `key` prop when rendering arrays in React (use `_id` from DB or another unique id).

- `axios is not defined`:
  - Ensure `import axios from 'axios'` is at the top of files using axios (e.g., `PlaceOrder.jsx`).

## Useful commands

- Install dependencies: `npm install`
- Start local dev server (backend): `npm run dev` (uses nodemon)
- Start frontend/admin (Vite): `npm run dev`

## Notes & next steps

- Add tests for backend controllers.
- Add validations and centralized error handling.
- Improve CI and linters.

---

If you want, I can:
- Add a `README.md` to each sub-project with specific commands and ports.
- Create a small `Makefile` or root-level scripts to start all three services concurrently.
- Walk through setting up Stripe session creation and a working example of redirect from the frontend.

Tell me which follow-up you'd like and I will implement it.
