# User Service

Profile, password, addresses, wishlist, and admin user management.
Shares the `users` collection with auth-service (both connect to the same MongoDB
database — this is intentional for a learning project; each still runs as an
independent, separately-deployable service with its own codebase).

## Endpoints (all require Bearer token)
- `GET/PUT /profile`
- `PUT /change-password`
- `POST /addresses`, `DELETE /addresses/:addressId`
- `GET/POST /wishlist`, `DELETE /wishlist/:productId`
- Admin: `GET /`, `GET /stats`, `PUT /:id/block`

## Run
```
npm install
npm start
```
Default port: **5005**
