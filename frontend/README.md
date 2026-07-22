# Frontend (React + Vite + Tailwind)

A modern, responsive online shopping UI: Home, Products (search/filter/sort/pagination),
Product Details (reviews, related products), Cart, Checkout, User Dashboard
(profile/orders/addresses/wishlist/settings), and a full Admin Dashboard
(analytics, product/category/order/user management).

## Setup
```
npm install
cp .env.example .env
npm run dev
```
Runs on **http://localhost:3000** by default and talks to the gateway at the URL
in `.env` (`VITE_API_GATEWAY_URL`). If you change `HOST` in
`../credentials/config.js`, update `.env` here to match — that is the only file
you need to touch on the frontend side.

## Admin login
- Username: `Vijay`
- Password: `123`

## Notes
- Dark mode toggle in the navbar (persisted to localStorage).
- Product images are served from picsum.photos (free public image CDN) — no
  asset downloads needed.
