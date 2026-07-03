const express = require("express");
const {
  placeOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  mockPayOrder,
} = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Customer routes
router.post("/",                protect, placeOrder);
router.get("/myorders",         protect, getMyOrders);       // before /:id
router.get("/:id",              protect, getOrderById);
router.post("/:id/pay",         protect, mockPayOrder);      // mock payment

// Admin routes
router.get("/",                 protect, adminOnly, getAllOrders);
router.put("/:id/status",       protect, adminOnly, updateOrderStatus);

module.exports = router;