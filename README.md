# RetailStore — Microservices E-Commerce Platform

A complete 3-tier retail store built for **learning and practicing DevOps**:
Docker, Kubernetes, Service Discovery, Ingress, Load Balancing, ConfigMaps,
Secrets, StatefulSets, and Horizontal Scaling — the application code is done;
you bring the containers.

## Architecture

```
RetailStore/
├── credentials/          ← SINGLE central config (all URLs, ports, secrets, Mongo URL)
├── shared/                ← seed data generator (data only, no shared runtime code)
├── gateway-service/        ← API Gateway (port 5000) — single entry point
├── auth-service/            ← Register / Login / JWT (port 5001)
├── product-service/          ← Catalog, search, categories, reviews, seeding (port 5002)
├── cart-service/               ← Shopping cart (port 5003)
├── order-service/                ← Checkout, order history, order admin (port 5004)
├── user-service/                   ← Profile, addresses, wishlist, user admin (port 5005)
├── notification-service/            ← Optional in-memory notification log (port 5006)
└── frontend/                          ← React (Vite) + Tailwind SPA (port 3000)
```

Every backend service is **fully independent**: its own `package.json`,
`server.js`, `models/`, `routes/`, `controllers/`, `middlewares/`, `config/`,
`.env.example`, and `README.md`. No shared Express app, no code coupling —
only a shared **data-only** config file and seed dataset.

## The single central config

**`credentials/config.js`** is the only file that knows about hostnames and
ports. Every service (and the frontend, via `.env`) derives its URLs from it.

To move from local development to a real server or Kubernetes cluster:
1. Edit `HOST` in `credentials/config.js` (e.g. `13.204.xxx.xxx` or `my-domain.com`),
   or simply set the `APP_HOST` environment variable — no code changes needed.
2. Update `frontend/.env` → `VITE_API_GATEWAY_URL` to match (browser code can't
   read server-side files directly, so this is the one companion value to keep in sync).

That's it — every service picks up the new URLs automatically.

## MongoDB

Uses a MongoDB **replica set** connection string out of the box:
```
mongodb://mongodb-0.mongo-svc:27017,mongodb-1.mongo-svc:27017,mongodb-2.mongo-svc:27017/retail-store?replicaSet=rs0
```
For local development it automatically falls back to a simple local URI
(`mongodb://localhost:27017/retail-store`) when `HOST` is `localhost`.
You'll need MongoDB running locally (a single instance is fine for dev —
`mongod` with default settings works) before starting the services.

## Sample data

On first run, `product-service` automatically seeds MongoDB (only if empty)
with **105 realistic products** across 10 categories (Electronics, Fashion,
Grocery, Beauty, Home & Kitchen, Sports, Books, Toys, Furniture, Accessories)
using real brand/product names (iPhone 15, Samsung Galaxy S24, Sony
WH-1000XM5, Nike Air Max, Levi's 511, etc.) with realistic INR pricing,
discounts, stock, ratings and review counts. Images are loaded from
picsum.photos (a free public image CDN) — nothing to download.

## Running locally

Start MongoDB first, then run each service in its own terminal (in any order —
the gateway will simply 502 on a route until that service is up):

```bash
# from RetailStore/
cd auth-service && npm install && npm start          # :5001
cd product-service && npm install && npm start       # :5002 (seeds DB on first run)
cd cart-service && npm install && npm start           # :5003
cd order-service && npm install && npm start          # :5004
cd user-service && npm install && npm start           # :5005
cd notification-service && npm install && npm start   # :5006 (optional)
cd gateway-service && npm install && npm start         # :5000

cd frontend && npm install && cp .env.example .env && npm run dev   # :3000
```

Then open **http://localhost:3000**.

## Login

- Register a new customer account from the UI, or
- **Admin login** (hardcoded per spec): username `Vijay`, password `123`

## What's intentionally NOT included

No Dockerfiles, docker-compose, Kubernetes manifests, Helm charts, Terraform,
CI/CD pipelines, or Nginx/Ingress configs — this is pure application source
code, ready for you to containerize and orchestrate as your own DevOps exercise.

## Tech stack

- **Frontend:** React 18 (Vite), Tailwind CSS, React Router v6, Axios, react-hot-toast
- **Backend:** Node.js, Express.js (per-service, fully independent)
- **Database:** MongoDB + Mongoose (replica-set-ready connection string)
- **Auth:** JWT + bcrypt, role-based (customer / admin)
