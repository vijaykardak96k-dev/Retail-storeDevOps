const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/userController");
const { protect, adminOnly } = require("../middlewares/auth");

router.use(protect);

router.get("/profile", ctrl.getProfile);
router.put("/profile", ctrl.updateProfile);
router.put("/change-password", ctrl.changePassword);

router.post("/addresses", ctrl.addAddress);
router.delete("/addresses/:addressId", ctrl.deleteAddress);

router.get("/wishlist", ctrl.getWishlist);
router.post("/wishlist", ctrl.addToWishlist);
router.delete("/wishlist/:productId", ctrl.removeFromWishlist);

// Admin
router.get("/", adminOnly, ctrl.getAllUsers);
router.get("/stats", adminOnly, ctrl.getUserStats);
router.put("/:id/block", adminOnly, ctrl.blockUser);

module.exports = router;
