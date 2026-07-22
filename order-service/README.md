# Order Service

Handles order creation (checkout), order history, and admin order management.

## Endpoints (all require Bearer token)
- `POST /` — create order `{ products, subtotal, tax, discount, total, address, paymentMethod }`
- `GET /` — current user's orders
- `GET /:id` — single order (owner only)
- Admin: `GET /all`, `GET /stats`, `PUT /:id/status`

## Run
```
npm install
npm start
```
Default port: **5004**
