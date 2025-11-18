const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Products");
const User = require("./models/User");
const Cart = require("./models/Card");
const products = require("./data/products");

dotenv.config();

// Connect to DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  });

const seedData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();


    // Create Admin User
    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@example.com", // removed space before email
      password: "123456",
      role: "admin",
    });

    const userId = createdUser._id;

    // Add admin user to each product
    const sampleProducts = products.map((p) => {
      return { ...p, user: userId }; // Make sure the schema expects `user`, not `userId`
    });

    await Product.insertMany(sampleProducts);

    console.log("Data Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error("Error seeding data:", err);
    process.exit(1);
  }
};

seedData();
