const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    orderId:             { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    userId:              { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount:              { type: Number, required: true },  // in paise (₹1 = 100 paise)
    currency:            { type: String, default: "INR" },
    razorpay_order_id:   { type: String, required: true },  // from Razorpay create order
    razorpay_payment_id: { type: String },                  // from Razorpay callback
    razorpay_signature:  { type: String },                  // for HMAC verification
    status: {
      type: String,
      enum: ["created", "paid", "failed", "refunded"],
      default: "created",
    },
    paidAt:   { type: Date },
    failedAt: { type: Date },
    refundId: { type: String },  // Razorpay refund ID
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);