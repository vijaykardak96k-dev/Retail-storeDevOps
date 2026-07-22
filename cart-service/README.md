# Cart Service

Manages each user's shopping cart (items, quantity, subtotal, tax, discount, total).

## Endpoints (all require Bearer token)
- `GET /` — get current user's cart with totals
- `POST /` — add item `{ productId, name, image, price, quantity }`
- `PUT /:productId` — update quantity `{ quantity }`
- `DELETE /:productId` — remove item
- `DELETE /` — clear cart

## Run
```
npm install
npm start
```
Default port: **5003**
