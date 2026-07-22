/**
 * API Gateway
 * -----------------------------------------------------------------
 * Single public entry point for the frontend. Routes requests to the
 * correct backend microservice based on path prefix. All downstream
 * URLs come from the central credentials/config.js file, so pointing
 * this gateway at production services only requires editing that
 * one file (or the APP_HOST env var).
 * -----------------------------------------------------------------
 */
const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");
const config = require("../credentials/config");

const app = express();
app.use(cors());

app.get("/health", (req, res) => res.json({ service: "gateway-service", status: "ok" }));

const routeMap = [
  { path: "/api/auth", target: config.AUTH_SERVICE_URL, rewrite: "^/api/auth" },
  { path: "/api/products", target: config.PRODUCT_SERVICE_URL, rewrite: "^/api/products" },
  { path: "/api/cart", target: config.CART_SERVICE_URL, rewrite: "^/api/cart" },
  { path: "/api/orders", target: config.ORDER_SERVICE_URL, rewrite: "^/api/orders" },
  { path: "/api/users", target: config.USER_SERVICE_URL, rewrite: "^/api/users" },
  { path: "/api/notifications", target: config.NOTIFICATION_SERVICE_URL, rewrite: "^/api/notifications" },
];

routeMap.forEach(({ path, target, rewrite }) => {
  app.use(
    path,
    createProxyMiddleware({
      target,
      changeOrigin: true,
      pathRewrite: { [`${rewrite}`]: "" },
      logLevel: "warn",
    })
  );
  console.log(`[gateway-service] ${path} -> ${target}`);
});

app.use((req, res) => res.status(404).json({ message: "No route matches this path on the gateway" }));

const PORT = config.PORTS.GATEWAY;
app.listen(PORT, () => console.log(`[gateway-service] running on port ${PORT}`));
