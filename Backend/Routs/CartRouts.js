const express = require("express");
const Cart = require("../models/Card"); // ✅ Model name should be Cart
const Product = require("../models/Products");
const router = express.Router();

// ✅ Helper: get cart by user or guest ID
const getCart = async (userId, guestId) => {
  if (userId) return await Cart.findOne({ user: userId });
  if (guestId) return await Cart.findOne({ guestId });
  return null;
};

// ✅ POST /api/cart - Add item to cart
router.post("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const price = Number(product.price);
    const qty = Number(quantity) || 1;

    if (isNaN(price) || isNaN(qty)) {
      return res.status(400).json({ message: "Invalid price or quantity" });
    }

    let existingCart = await getCart(userId, guestId);

    if (existingCart) {
      const index = existingCart.products.findIndex(
        (p) =>
          p.productId.toString() === productId &&
          p.size === size &&
          p.color === color
      );

      if (index > -1) {
        existingCart.products[index].quantity += qty;
      } else {
        existingCart.products.push({
          productId,
          name: product.name,
          image: product.image[0],
          price,
          size,
          color,
          quantity: qty,
        });
      }

      existingCart.totalPrice = existingCart.products.reduce(
        (acc, item) => acc + Number(item.price) * Number(item.quantity),
        0
      );

      await existingCart.save();
      return res.status(200).json(existingCart);
    } else {
      const newCart = await Cart.create({
        user: userId || undefined,
        guestId: guestId || "guest_" + new Date().getTime(),
        products: [
          {
            productId,
            name: product.name,
            image: product.image[0],
            price,
            size,
            color,
            quantity: qty,
          },
        ],
        totalPrice: price * qty,
      });

      return res.status(201).json(newCart);
    }
  } catch (err) {
    console.error("Cart Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// ✅ PUT /api/cart - Update quantity or remove item
router.put("/", async (req, res) => {
  const { productId, quantity, size, color, guestId, userId } = req.body;

  try {
    const cart = await getCart(userId, guestId);
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const index = cart.products.findIndex(
      (p) =>
        p.productId.toString() === productId &&
        p.size === size &&
        p.color === color
    );

    if (index > -1) {
      if (Number(quantity) > 0) {
        cart.products[index].quantity = Number(quantity);
      } else {
        cart.products.splice(index, 1); // Remove item
      }

      cart.totalPrice = cart.products.reduce((acc, item) => {
        const price = Number(item.price);
        const qty = Number(item.quantity);
        return acc + (isNaN(price * qty) ? 0 : price * qty);
      }, 0);

      await cart.save();
      return res.status(200).json(cart);
    } else {
      return res.status(404).json({ message: "Product not found in cart" });
    }
  } catch (err) {
    console.error("Cart update error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// ✅ GET /api/cart?userId=...&guestId=...
router.get("/", async (req, res) => {
  const { userId, guestId } = req.query;

  try {
    const cart = await getCart(userId, guestId);
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    return res.status(200).json(cart);
  } catch (err) {
    console.error("Fetch cart error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/cart
// @desc    Remove product from cart
// @access  Public or Protected
router.delete("/", async (req, res) => {
  const { productId, size, color, guestId, userId } = req.body;

  try {
    let cart = await getCart(userId, guestId);

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Find the index of the product to remove
    const productIndex = cart.products.findIndex(
      (p) =>
        p.productId.toString() === productId &&
        p.size === size &&
        p.color === color
    );

    if (productIndex > -1) {
      // Remove the product from the array
      cart.products.splice(productIndex, 1);

      // Recalculate the total price
      cart.totalPrice = cart.products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );

      await cart.save();
      return res.status(200).json(cart);
    } else {
      return res
        .status(404)
        .json({ message: "Product not found in cart" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});
// dispaly 

router.get("/", async (req, res) => {
  const { userId, guestId } = req.query;
  try {
    const cart = await getCart(userId, guestId);

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    return res.status(200).json(cart);
  } catch (err) {
    console.error("Fetch cart error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});
// @route post /api/cart/mearg
router.post("/merge", async (req, res) => {
  const { guestId } = req.body;

  try {
    const guestCart = await Cart.findOne({ guestId });
    const userCart = await Cart.findOne({ user: req.userId});

    // 🧠 Case 1: No guest cart found
    if (!guestCart) {
      if (userCart) {
        return res.status(200).json(userCart); // already has a cart
      }
      return res.status(404).json({ message: "Guest cart not found" });
    }

    // 🧠 Case 2: Guest cart is empty
    if (guestCart.products.length === 0) {
      return res.status(400).json({ message: "Guest cart is empty" });
    }

    // 🧠 Case 3: User has existing cart → Merge
    if (userCart) {
      guestCart.products.forEach((guestItem) => {
        const productIndex = userCart.products.findIndex(
          (item) =>
            item.productId.toString() === guestItem.productId.toString() &&
            item.size === guestItem.size &&
            item.color === guestItem.color
        );

        if (productIndex > -1) {
          userCart.products[productIndex].quantity += guestItem.quantity;
        } else {
          userCart.products.push(guestItem);
        }
      });

      // Recalculate total price
      userCart.totalPrice = userCart.products.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );

      await userCart.save();
      await Cart.deleteOne({ guestId });

      return res.status(200).json(userCart);
    }

    // 🧠 Case 4: User does not have a cart → convert guest cart
    guestCart.user = req.userId;
    guestCart.guestId = undefined;
    await guestCart.save();

    return res.status(200).json(guestCart);

  } catch (err) {
    console.error("Error merging cart:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
