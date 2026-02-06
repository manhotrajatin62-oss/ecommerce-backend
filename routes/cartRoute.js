const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const {
  addToCart,
  getCart,
  removeFromCart,
} = require("../controllers/cartController");

router.get("/", protect, authorize("user"), getCart);
router.post("/add/:productId", protect, authorize("user"), addToCart);
router.delete("/:productId", protect, authorize("user"), removeFromCart);

module.exports = router;
