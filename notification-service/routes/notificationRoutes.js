const express = require("express");
const router = express.Router();

// In-memory notification log (demo purposes only)
const notifications = [];

router.post("/", (req, res) => {
  const { type, message, user } = req.body;
  const notification = { id: notifications.length + 1, type, message, user, createdAt: new Date() };
  notifications.unshift(notification);
  console.log(`[notification-service] ${type}: ${message}`);
  res.status(201).json(notification);
});

router.get("/", (req, res) => {
  res.json(notifications.slice(0, 50));
});

module.exports = router;
