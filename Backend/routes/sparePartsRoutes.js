const express = require("express");
const {
  getParts,
  getCompatibleParts,
  getCategories,
  getPartById,
  createPart,
  updatePart,
  deletePart,
} = require("../controllers/sparePartController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Public — specific routes BEFORE /:id
router.get("/",           getParts);
router.get("/compatible", getCompatibleParts);  // ?brand=Hero&model=Splendor Plus&year=2024
router.get("/categories", getCategories);
router.get("/:id",        getPartById);

// Admin only
router.post("/",          protect, adminOnly, createPart);
router.put("/:id",        protect, adminOnly, updatePart);
router.delete("/:id",     protect, adminOnly, deletePart);

module.exports = router;