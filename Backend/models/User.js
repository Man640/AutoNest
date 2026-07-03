const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    phone:    { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role:     { type: String, enum: ["customer", "admin"], default: "customer" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Hash password manually in controller — skip pre-save hook entirely
module.exports = mongoose.model("User", userSchema);