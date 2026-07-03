const express = require("express");
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// All cart routes are protected — must be logged in
router.get("/",             protect, getCart);
router.post("/",            protect, addToCart);
router.put("/:productId",   protect, updateCartItem);
router.delete("/clear",     protect, clearCart);      // clear BEFORE /:productId
router.delete("/:productId",protect, removeFromCart);

module.exports = router;