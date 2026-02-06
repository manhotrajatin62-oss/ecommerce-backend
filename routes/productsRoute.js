const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const {
  createProduct,
  getProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { productSchema } = require("../validation/productValidation");
const validate = require("../middleware/validateMiddleware");

router.get("/", protect, getProducts);
router.get("/:id", protect, getProduct);
router.post("/", protect, authorize("admin"), validate(productSchema), createProduct);
router.put("/:id", protect, authorize("admin"),validate(productSchema), updateProduct);
router.delete("/:id", protect, authorize("admin"), deleteProduct);

module.exports = router;
