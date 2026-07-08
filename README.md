# AgriConnect

AgriConnect is a modern full-stack agriculture trading platform for connecting farmers directly with buyers without middlemen. It includes React dashboards, a crop marketplace, JWT + OTP auth APIs, MongoDB schemas, mock AI modules, payment-ready routes, order tracking, admin controls, and a responsive Tailwind UI.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide React
- Backend: Node.js, Express, MongoDB, Mongoose
- Auth: JWT with mock OTP login
- AI: Mock price, demand, crop recommendation, and disease detection services
- Payments: UPI payload flow and Stripe PaymentIntent-ready endpoint

## Project Structure

```text
agriconnect/
  client/              React + Tailwind frontend
  server/              Express + MongoDB API
  package.json         Root scripts for full-stack development
```

## Pages Included

- Landing Page
- Farmer Dashboard
- Buyer Dashboard
- Login/Register Page
- Crop Marketplace
- Product Details Page
- AI Insights Dashboard
- Contact Page
- Admin Dashboard
- Order Tracking Page

## Backend Modules

- `User`, `Farmer`, `Buyer`, `Crop`, `Order`, `Payment`, `Notification`, `Review` models
- Auth routes: register, send OTP, verify OTP, login, forgot password, profile update
- Crop routes: marketplace search, filters, upload listing, update listing
- Order routes: create order, tracking updates, reviews
- AI routes: price predictor, demand forecast, crop recommendation, disease detection, suggestions
- Payment routes: UPI payment payload and Stripe intent flow
- Admin routes: users, listings, orders, stats, fraud alerts

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Start MongoDB locally, or set `MONGODB_URI` to your hosted MongoDB connection string.

4. Run the full stack:

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend health: `http://localhost:5000/api/health`

## Demo Auth Notes

In development, OTP is always `123456`. For production, connect `/api/auth/send-otp` to an SMS provider and set a strong `JWT_SECRET`.

## Payment Notes

UPI flow returns a QR-compatible `upi://pay` payload. Stripe returns a mock client secret unless `STRIPE_SECRET_KEY` is set.

## Hosting Readiness

- Deploy `client` to Vercel, Netlify, or any static host after `npm --prefix client run build`.
- Deploy `server` to Render, Railway, Fly.io, or a Node-capable VPS.
- Use MongoDB Atlas for hosted database.
- Set `CLIENT_URL`, `MONGODB_URI`, `JWT_SECRET`, and `STRIPE_SECRET_KEY` in production.
