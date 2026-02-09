const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const validate = require("../middleware/validateMiddleware");
const authorize = require("../middleware/roleMiddleware");
const {
  addToCart,
  getCart,
  removeFromCart,
  updateQuantity,
} = require("../controllers/cartController");
const { updateQuantitySchema } = require("../validation/cartValidation");

router.use(protect, authorize("user"))

router.get("/", getCart);
router.post("/add/:productId", addToCart);
router.patch("/:productId", validate(updateQuantitySchema), updateQuantity)
router.delete("/:productId", removeFromCart);

module.exports = router;
