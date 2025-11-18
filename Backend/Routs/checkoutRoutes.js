const express = require("express");
const mongoose = require("mongoose");
const Checkout = require("../models/Checkout");
const Product = require("../models/Products");
const Cart = require("../models/Card");
const Order = require("../models/Order");
const { protect } = require("../Middleware/authMiddleware");

const router = express.Router();

// @route   POST /api/checkout
// @desc    Create new checkout session
// @access  Protected
router.post("/", protect, async (req, res) => {
  const {
    checkoutItems,
    shippingAddress,
    paymentMethod,
    totalPrice,
  } = req.body;

  if (!checkoutItems || checkoutItems.length === 0) {
    return res.status(400).json({ message: "No items in Checkout" });
  }

  try {
    const newCheckout = await Checkout.create({
      user: req.user._id,
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      paymentStatus: "Pending",
      isPaid: false,
      
    });

    console.log(`Checkout created for user: ${req.user._id}`);
    res.status(201).json(newCheckout);
  } catch (error) {
    console.error("Checkout creation error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/checkout/:id/pay
// @desc    Update checkout to paid
// @access  Protected
router.put("/:id/pay", protect, async (req, res) => {
  const { paymentStatus, paymentDetails } = req.body;

  try {
    const checkout = await Checkout.findById(req.params.id);

    if (!checkout) {
      return res.status(404).json({ message: "Checkout not found" });
    }

    if (paymentStatus === "paid") {
      checkout.isPaid = true;
      checkout.paymentDetails = paymentDetails;
      checkout.paymentStatus = paymentStatus;
      checkout.paidAt = Date.now();

      await checkout.save();
      res.status(200).json(checkout);
    } else {
      res.status(400).json({ message: "Invalid payment status" });
    }
  } catch (error) {
    console.error("Payment update error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/checkout/:id/finalize
// @desc    Finalize checkout into confirmed order
// @access  Protected
router.post("/:id/finalize", protect, async (req, res) => {
  const checkoutId = req.params.id;

  // ✅ Validate ObjectId format
  if (!mongoose.Types.ObjectId.isValid(checkoutId)) {
    return res.status(400).json({ message: "Invalid checkout ID format" });
  }

  try {
    const checkout = await Checkout.findById(checkoutId);

    if (!checkout) {
      return res.status(404).json({ message: "Checkout not found" });
    }

    if (checkout.isPaid && !checkout.isFinalized) {
      const finalOrder = await Order.create({
        user: checkout.user,
        checkoutItems: checkout.checkoutItems, // ✅ Corrected casing
        shippingAddress: checkout.shippingAddress,
        
        paymentMethod: checkout.paymentMethod,
        totalPrice: checkout.totalPrice,
        isPaid: true,
        paidAt: checkout.paidAt,
        isDelivered: false,
        paymentStatus: "paid",
        paymentDetails: checkout.paymentDetails,
      });

      checkout.isFinalized = true;
      checkout.isFinalizedAt = Date.now();
      await checkout.save();

      await Cart.findOneAndDelete({ user: checkout.user });

      res.status(201).json(finalOrder);
    } else if (checkout.isFinalized) {
      res.status(400).json({ message: "Checkout already finalized" });
    } else {
      res.status(400).json({ message: "Checkout is not paid" });
    }
  } catch (err) {
    console.error("Finalize error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
