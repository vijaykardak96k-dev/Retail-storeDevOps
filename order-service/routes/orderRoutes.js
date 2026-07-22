const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/orderController");
const { protect, adminOnly } = require("../middlewares/auth");

router.use(protect);
router.post("/", ctrl.createOrder);
router.get("/", ctrl.getMyOrders);
router.get("/stats", adminOnly, ctrl.getOrderStats);
router.get("/all", adminOnly, ctrl.getAllOrders);
router.put("/:id/status", adminOnly, ctrl.updateOrderStatus);
router.get("/:id", ctrl.getOrderById);

module.exports = router;
