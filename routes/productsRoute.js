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

router.use(protect)

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/", authorize("admin"), validate(productSchema), createProduct);
router.patch("/:id", authorize("admin"),validate(productSchema), updateProduct);
router.delete("/:id", authorize("admin"), deleteProduct);

module.exports = router;
