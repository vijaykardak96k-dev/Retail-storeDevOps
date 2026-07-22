/**
 * Frontend config
 * ---------------------------------------------------------------
 * Browser code cannot import a Node.js file from outside the Vite
 * project root, so this file mirrors the single value the frontend
 * needs from the central ../../credentials/config.js.
 *
 * IMPORTANT: If you change API_GATEWAY_URL in credentials/config.js
 * (e.g. localhost -> your server IP), also update VITE_API_GATEWAY_URL
 * in frontend/.env to match. That is the ONLY frontend file that
 * needs touching.
 * ---------------------------------------------------------------
 */
export const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || "http://localhost:5000";
