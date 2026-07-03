const Vehicle = require("../models/Vehicle");

// ── GET /api/vehicles ────────────────────────────────────────
// Public — get all vehicles with optional filters
const getVehicles = async (req, res) => {
  try {
    const { category, brand, minPrice, maxPrice, sort } = req.query;

    const filter = { isAvailable: true };

    if (category) filter.category = category;
    if (brand)    filter.brand    = new RegExp(brand, "i");
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 }; // default: newest first
    if (sort === "price_asc")  sortOption = { price:  1 };
    if (sort === "price_desc") sortOption = { price: -1 };

    const vehicles = await Vehicle.find(filter).sort(sortOption);

    res.json({
      success: true,
      count: vehicles.length,
      vehicles,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/vehicles/:id ────────────────────────────────────
// Public — get single vehicle by ID
const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json({ success: true, vehicle });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── POST /api/vehicles ───────────────────────────────────────
// Admin only — add a new vehicle
const createVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.status(201).json({ success: true, vehicle });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── PUT /api/vehicles/:id ────────────────────────────────────
// Admin only — update a vehicle
const updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json({ success: true, vehicle });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── DELETE /api/vehicles/:id ─────────────────────────────────
// Admin only — soft delete (mark unavailable, don't remove from DB)
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { isAvailable: false },
      { new: true }
    );

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json({ success: true, message: "Vehicle removed from listings" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── GET /api/vehicles/brands ─────────────────────────────────
// Public — get all unique brands (for filter dropdown)
const getBrands = async (req, res) => {
  try {
    const brands = await Vehicle.distinct("brand", { isAvailable: true });
    res.json({ success: true, brands });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getBrands,
};