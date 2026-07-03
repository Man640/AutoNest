const Order   = require("../models/Order");
const Cart    = require("../models/Cart");
const Payment = require("../models/Payment");

// ── POST /api/orders ─────────────────────────────────────────
// Place an order from current cart
const placeOrder = async (req, res) => {
  try {
    const { shippingAddress } = req.body;

    if (!shippingAddress) {
      return res.status(400).json({ message: "Shipping address is required" });
    }

    const { name, phone, line1, city, state, pincode } = shippingAddress;
    if (!name || !phone || !line1 || !city || !state || !pincode) {
      return res.status(400).json({ message: "Complete shipping address is required" });
    }

    // 1. Get user's cart
    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2. Create the order
    const order = await Order.create({
      userId:          req.user.id,
      items:           cart.items,
      shippingAddress,
      totalAmount:     cart.totalAmount,
      status:          "pending",
    });

    // 3. Clear the cart after order placed
    await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: [], totalAmount: 0 }
    );

    res.status(201).json({ success: true, order });
  } catch (error) {
    console.error("ORDER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/orders/myorders ─────────────────────────────────
// Get logged-in user's order history
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/orders/:id ──────────────────────────────────────
// Get single order detail (owner or admin)
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Only the owner or admin can view
    if (order.userId.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorised" });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/orders ──────────────────────────────────────────
// Admin — get all orders
const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};

    const orders = await Order.find(filter).sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── PUT /api/orders/:id/status ───────────────────────────────
// Admin — update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "paid", "processing", "shipped", "delivered", "cancelled"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const update = { status };
    if (status === "delivered") update.deliveredAt = new Date();
    if (status === "cancelled") update.cancelledAt = new Date();

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/orders/:id/pay (MOCK) ─────────────────────────
// Mock payment — simulates Razorpay success
// When Razorpay is ready, replace this function only
const mockPayOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorised" });
    }

    if (order.status !== "pending") {
      return res.status(400).json({ message: "Order already processed" });
    }

    // Create a mock payment record
    const payment = await Payment.create({
      orderId:             order._id,
      userId:              req.user.id,
      amount:              order.totalAmount * 100, // paise
      currency:            "INR",
      razorpay_order_id:   `mock_order_${Date.now()}`,
      razorpay_payment_id: `mock_pay_${Date.now()}`,
      razorpay_signature:  `mock_sig_${Date.now()}`,
      status:              "paid",
      paidAt:              new Date(),
    });

    // Update order status to paid
    order.status    = "paid";
    order.paymentId = payment._id;
    await Order.findByIdAndUpdate(order._id, {
      status:    "paid",
      paymentId: payment._id,
    });

    res.json({
      success: true,
      message: "Payment successful",
      payment,
      order: { ...order.toObject(), status: "paid" },
    });
  } catch (error) {
    console.error("PAYMENT ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  mockPayOrder,
};