# Gateway Service

Single public entry point. The frontend only ever talks to this service.
Routes requests by path prefix to the correct downstream microservice.

| Path prefix          | Forwards to        |
|-----------------------|--------------------|
| `/api/auth/*`          | auth-service        |
| `/api/products/*`      | product-service     |
| `/api/cart/*`          | cart-service         |
| `/api/orders/*`        | order-service        |
| `/api/users/*`         | user-service          |
| `/api/notifications/*` | notification-service  |

All target URLs are read from `../credentials/config.js` — change `HOST` there
(or set `APP_HOST` env var) to point the whole app at a new IP/domain/K8s service.

## Run
```
npm install
npm start
```
Default port: **5000**
