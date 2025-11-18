const express = require("express");
const Product = require("../models/Products"); // Capitalized model name
const { protect, admin } = require("../Middleware/authMiddleware");

const router = express.Router();

// @route   GET /api/admin/products
// @desc    Get all products
// @access  Private/Admin
router.get("/", protect, admin, async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
