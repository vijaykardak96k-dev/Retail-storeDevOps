const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/productController");
const { protect, adminOnly } = require("../middlewares/auth");

router.get("/", ctrl.getProducts);
router.get("/categories", ctrl.getCategories);
router.get("/stats", protect, adminOnly, ctrl.getStats);
router.get("/:id", ctrl.getProductById);
router.get("/:id/related", ctrl.getRelatedProducts);
router.post("/:id/reviews", protect, ctrl.addReview);

// Admin-only CRUD
router.post("/", protect, adminOnly, ctrl.createProduct);
router.put("/:id", protect, adminOnly, ctrl.updateProduct);
router.delete("/:id", protect, adminOnly, ctrl.deleteProduct);

module.exports = router;
