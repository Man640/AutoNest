const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema(
  {
    productId:   { type: mongoose.Schema.Types.ObjectId, required: true },
    productType: { type: String, enum: ["Vehicle", "SparePart"], required: true },
    quantity:    { type: Number, required: true, min: 1, default: 1 },
    price:       { type: Number, required: true },
    name:        { type: String, required: true },
    image:       { type: String },
  },
  { _id: false }
);

const cartSchema = new mongoose.Schema(
  {
    userId:      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    items:       [cartItemSchema],
    totalAmount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// No pre-save hook — total calculated in controller
module.exports = mongoose.model("Cart", cartSchema);