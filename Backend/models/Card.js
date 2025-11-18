const mongoose = require("mongoose");

// 🛒 Schema for individual items in the cart
const cartItemsSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product", // Refers to your Product model
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    size: String,
    color: String,
    quantity: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  { _id: false }
);

// 🛒 Main Cart Schema
const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true, // for quick user cart lookup
    },
    guestId: {
      type: String,
      index: true, // for quick guest cart lookup
    },
    products: {
      type: [cartItemsSchema],
      default: [],
    },
    totalPrice: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

// ✅ Ensure either user or guestId is set
cartSchema.pre("validate", function (next) {
  if (!this.user && !this.guestId) {
    return next(new Error("Cart must have either a user or guestId."));
  }
  next();
});

// ✅ Export the Cart model
module.exports = mongoose.model("Cart", cartSchema);
