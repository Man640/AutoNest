const SparePart = require("../models/SpareParts");

// ── GET /api/parts ───────────────────────────────────────────
// Public — get all parts with optional filters
const getParts = async (req, res) => {
  try {
    const { category, brand, minPrice, maxPrice, sort } = req.query;

    const filter = { isAvailable: true };

    if (category) filter.category = new RegExp(category, "i");
    if (brand)    filter.brand    = new RegExp(brand, "i");
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === "price_asc")  sortOption = { price:  1 };
    if (sort === "price_desc") sortOption = { price: -1 };

    const parts = await SparePart.find(filter).sort(sortOption);

    res.json({ success: true, count: parts.length, parts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/parts/compatible?brand=Hero&model=Splendor Plus&year=2024 ──
// Public — THE core AutoNest feature
// Returns all parts that fit a specific bike
const getCompatibleParts = async (req, res) => {
  try {
    const { brand, model, year } = req.query;

    if (!brand || !model || !year) {
      return res.status(400).json({
        message: "brand, model and year are required",
      });
    }

    const parts = await SparePart.find({
      isAvailable: true,
      compatibility: {
        $elemMatch: {
          brand: new RegExp(`^${brand}$`, "i"),
          model: new RegExp(`^${model}$`, "i"),
          year:  Number(year),
        },
      },
    }).sort({ category: 1 });

    res.json({
      success: true,
      bike: { brand, model, year },
      count: parts.length,
      parts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/parts/categories ────────────────────────────────
// Public — unique part categories for filter dropdown
const getCategories = async (req, res) => {
  try {
    const categories = await SparePart.distinct("category", { isAvailable: true });
    res.json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/parts/:id ───────────────────────────────────────
// Public — single part detail
const getPartById = async (req, res) => {
  try {
    const part = await SparePart.findById(req.params.id);
    if (!part) {
      return res.status(404).json({ message: "Part not found" });
    }
    res.json({ success: true, part });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/parts ──────────────────────────────────────────
// Admin only — add a new spare part
const createPart = async (req, res) => {
  try {
    const part = await SparePart.create(req.body);
    res.status(201).json({ success: true, part });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── PUT /api/parts/:id ───────────────────────────────────────
// Admin only — update a part
const updatePart = async (req, res) => {
  try {
    const part = await SparePart.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!part) {
      return res.status(404).json({ message: "Part not found" });
    }
    res.json({ success: true, part });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── DELETE /api/parts/:id ────────────────────────────────────
// Admin only — soft delete
const deletePart = async (req, res) => {
  try {
    const part = await SparePart.findByIdAndUpdate(
      req.params.id,
      { isAvailable: false },
      { new: true }
    );
    if (!part) {
      return res.status(404).json({ message: "Part not found" });
    }
    res.json({ success: true, message: "Part removed from listings" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getParts,
  getCompatibleParts,
  getCategories,
  getPartById,
  createPart,
  updatePart,
  deletePart,
};