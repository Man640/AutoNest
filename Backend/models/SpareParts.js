const mongoose = require("mongoose");

const compatibilitySchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    model: { type: String, required: true },
    year:  { type: Number, required: true },
  },
  { _id: false }
);

const sparePartSchema = new mongoose.Schema(
  {
    name:          { type: String, required: true, trim: true },
    partNumber:    { type: String, required: true, unique: true, uppercase: true },
    brand:         { type: String, required: true },
    category:      { type: String, required: true },  // Engine, Brakes, Electrical…
    price:         { type: Number, required: true },
    mrp:           { type: Number, required: true },
    stock:         { type: Number, required: true, default: 0 },
    images:        [{ type: String }],
    compatibility: [compatibilitySchema],             // which bikes this part fits
    description:   { type: String },
    isAvailable:   { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Core feature: fast lookup by exact bike
sparePartSchema.index({
  "compatibility.brand": 1,
  "compatibility.model": 1,
  "compatibility.year": 1,
});
sparePartSchema.index({ category: 1 });

module.exports = mongoose.model("SparePart", sparePartSchema);