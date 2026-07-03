const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    productId:   { type: mongoose.Schema.Types.ObjectId, required: true },
    productType: { type: String, enum: ["Vehicle", "SparePart"], required: true },
    name:        { type: String, required: true },
    image:       { type: String },
    quantity:    { type: Number, required: true, min: 1 },
    price:       { type: Number, required: true },  // locked at order time
  },
  { _id: false }
);

const shippingAddressSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true },
    phone:   { type: String, required: true },
    line1:   { type: String, required: true },
    line2:   { type: String },
    city:    { type: String, required: true },
    state:   { type: String, required: true },
    pincode: { type: String, required: true },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    userId:          { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items:           [orderItemSchema],
    shippingAddress: { type: shippingAddressSchema, required: true },
    totalAmount:     { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "paid", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    paymentId:    { type: mongoose.Schema.Types.ObjectId, ref: "Payment" },
    deliveredAt:  { type: Date },
    cancelledAt:  { type: Date },
    cancelReason: { type: String },
  },
  { timestamps: true }
);

orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ status: 1 });

module.exports = mongoose.model("Order", orderSchema);