const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    year: { type: String, required: true },

    category: {
      type: String,
      // Only these values are allowed.
      // Prevents invalid categories from being stored.
      enum: ["commuter", "sport_supersport", "adventure"],
      required: true,
    },

    price: { type: Number, required: true }, // AutoNest price
    mrp: { type: Number, required: true }, // offline showroom price
    engineCC: { type: Number, required: true },
    colors: [
      {
        name: { type: String, required: true },
        hexCode: { type: String },
        images: [{ type: String }], // cloudinary URLs
      },
    ],
    stock: { type: Number, required: true, default: 0 },
    isAvailable: { type: Boolean, default: true },
    specs: { type: mongoose.Schema.Types.Mixed },
    description: { type: String },
    highlights: [{ type: String }], // selling point bullets
  },
  { timestamps: true },
);

vehicleSchema.index({ category: 1, brand: 1 });
vehicleSchema.index({ price: 1 });

module.exports = mongoose.model("Vehicle", vehicleSchema);
