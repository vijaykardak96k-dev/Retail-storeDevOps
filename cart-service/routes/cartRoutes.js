const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/cartController");
const { protect } = require("../middlewares/auth");

router.use(protect);
router.get("/", ctrl.getCart);
router.post("/", ctrl.addToCart);
router.put("/:productId", ctrl.updateCartItem);
router.delete("/:productId", ctrl.removeFromCart);
router.delete("/", ctrl.clearCart);

module.exports = router;
