const express = require("express");
const {
  getVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getBrands,
} = require("../controllers/vehicleController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes — /brands MUST be before /:id or Express treats "brands" as an id
router.get("/",       getVehicles);
router.get("/brands", getBrands);      // ← must come before /:id
router.get("/:id",    getVehicleById); // ← catches everything else

// Admin only
router.post("/",      protect, adminOnly, createVehicle);
router.put("/:id",    protect, adminOnly, updateVehicle);
router.delete("/:id", protect, adminOnly, deleteVehicle);

module.exports = router;