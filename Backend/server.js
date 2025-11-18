const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDb = require("./Config/Db");

// Routes
const userRouts = require("./Routs/UserRouts");
const productRouts = require("./Routs/ProductRouts");
const CartRouts = require("./Routs/CartRouts");
const CheckRouts = require("./Routs/checkoutRoutes");
const OrderRouts = require("./Routs/OrderRouts");
const UploadRouts = require("./Routs/UplodeRouts");
const SubscribeRouts = require("./Routs/SubscriberRouts");

// Admin routes
const AdminRouts = require("./Routs/AdminRouts");
const ProductAdminRouts = require("./Routs/ProductAdminRouts");
const OrderAdminRouts = require("./Routs/AdminOrderRouts");

// Models
const User = require("./models/User");
const Products = require("./models/Products");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect DB
connectDb();

// ✅ Test route
app.get("/", (req, res) => {
  res.send("WELCOME TO UPTODATE API");
});

// ✅ Login route
app.post("/api/user/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ⚠️ Password should be hashed in production
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.status(200).json({ message: "User login successful", user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ Register route
app.post("/api/user/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already registered" });
    }

    const user = await User.create({
      name,
      email,
      password, // ⚠️ Should hash password
    });

    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
// best-seller 
app.get("/api/products/best-seller", async (req, res) => {
  try {
    const products = await Products.find({ isBestSeller: true }).limit(8);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ Main Routes
app.use("/api/users", userRouts);
app.use("/api/products", productRouts);   // best-seller + collections moved here
app.use("/api/cart", CartRouts);
app.use("/api/checkout", CheckRouts);
app.use("/api/orders", OrderRouts);
app.use("/api/upload", UploadRouts);
app.use("/api", SubscribeRouts);

// ✅ Admin Routes
app.use("/api/admin/users", AdminRouts);
app.use("/api/admin/products", ProductAdminRouts);
app.use("/api/admin/orders", OrderAdminRouts);

// Start Server
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
});
