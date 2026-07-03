const jwt  = require("jsonwebtoken");
const User = require("../models/User");

// ── protect ─────────────────────────────────────────────────
// Verifies JWT on every protected route
// Attaches req.user so controllers know who is calling
const protect = async (req, res, next) => {
  try {
    let token;

    // Token comes in the Authorization header as: Bearer <token>
    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorised — no token" });
    }

    // Verify and decode
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (exclude password)
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    next();
  } catch (error) {
    res.status(401).json({ message: "Not authorised — invalid token" });
  }
};

// ── adminOnly ────────────────────────────────────────────────
// Always use AFTER protect
// Blocks non-admin users from admin routes
const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

module.exports = { protect, adminOnly };