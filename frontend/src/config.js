/**
 * Frontend config
 * ---------------------------------------------------------------
 * Kubernetes:
 * Ingress exposes /api and forwards traffic to gateway-service.
 *
 * Browser will call:
 * http://<load-balancer>/api
 *
 * Do not use localhost or service DNS here because this code
 * runs inside the user's browser.
 * ---------------------------------------------------------------
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_GATEWAY_URL || "/api";
