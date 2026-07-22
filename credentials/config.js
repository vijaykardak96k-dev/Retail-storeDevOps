/**
 * =====================================================================
 * CENTRAL CONFIGURATION FILE
 * =====================================================================
 * This is the ONLY file you need to edit when moving from localhost
 * to a real server / domain / Kubernetes cluster.
 *
 * Every microservice and the gateway reads its URLs from this file.
 *
 * HOW TO USE:
 *   - Local development -> leave everything as "localhost"
 *   - Deploying to a VM  -> replace "localhost" with your IP (e.g. 13.204.xxx.xxx)
 *   - Deploying to K8s   -> replace "localhost" with the K8s service name
 *                           (e.g. "auth-service.default.svc.cluster.local")
 *
 * You never need to touch any other file in any service - every service
 * requires this file and reads its values from here.
 * =====================================================================
 */

// Change this ONE value to switch environments quickly.
// e.g. HOST = "13.204.10.25"  or  HOST = "my-domain.com"
const HOST = process.env.APP_HOST || "localhost";

// Ports for every service (only change if you have a real reason to)
const PORTS = {
  GATEWAY: process.env.GATEWAY_PORT || 5000,
  AUTH: process.env.AUTH_PORT || 5001,
  PRODUCT: process.env.PRODUCT_PORT || 5002,
  CART: process.env.CART_PORT || 5003,
  ORDER: process.env.ORDER_PORT || 5004,
  USER: process.env.USER_PORT || 5005,
  NOTIFICATION: process.env.NOTIFICATION_PORT || 5006,
  FRONTEND: process.env.FRONTEND_PORT || 3000,
};

const config = {
  HOST,
  PORTS,

  // ---- Public-facing service URLs (built from HOST + PORTS above) ----
  FRONTEND_URL: `http://${HOST}:${PORTS.FRONTEND}`,
  API_GATEWAY_URL: `http://${HOST}:${PORTS.GATEWAY}`,
  AUTH_SERVICE_URL: `http://${HOST}:${PORTS.AUTH}`,
  PRODUCT_SERVICE_URL: `http://${HOST}:${PORTS.PRODUCT}`,
  ORDER_SERVICE_URL: `http://${HOST}:${PORTS.ORDER}`,
  USER_SERVICE_URL: `http://${HOST}:${PORTS.USER}`,
  CART_SERVICE_URL: `http://${HOST}:${PORTS.CART}`,
  NOTIFICATION_SERVICE_URL: `http://${HOST}:${PORTS.NOTIFICATION}`,

  // ---- MongoDB Replica Set connection string ----
  // Works with a local single-node Mongo for dev (mongodb://localhost:27017/...)
  // and a real 3-node replica set in Kubernetes (StatefulSet) in production.
  MONGODB_URL:
    process.env.MONGODB_URL ||
    (HOST === "localhost"
      ? "mongodb://localhost:27017/retail-store"
      : `mongodb://mongodb-0.mongo-svc:27017,mongodb-1.mongo-svc:27017,mongodb-2.mongo-svc:27017/retail-store?replicaSet=rs0`),

  // ---- Shared auth secret (all services must agree on this to verify JWTs) ----
  JWT_SECRET: process.env.JWT_SECRET || "retail-store-super-secret-change-me",
  JWT_EXPIRES_IN: "7d",

  // ---- Hardcoded admin credentials (per project spec) ----
  ADMIN_USERNAME: "Vijay",
  ADMIN_PASSWORD: "123",
};

module.exports = config;
