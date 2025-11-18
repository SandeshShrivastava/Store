const express = require("express");
const router = express.Router();
const Product = require("../models/Products");
const { protect, admin } = require("../Middleware/authMiddleware");
const e = require("express");
const products = require("../data/products");

// @desc    Create a new product
// @route   POST /api/products
// @access  Public or Protected
router.post("/", protect, admin, async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            discountPrice,
            countInStock,
            category,
            brand,
            sizes,
            color,
            collections,
            material,
            gender,
            image,
            isFeatured,
            isPublished,
            tags,
            dimensions,
            weight,
            sku,
            user, // optional: pass from frontend or auth middleware
        } = req.body;

        const product = new Product({
            name,
            description,
            price,
            discountPrice,
            countInStock,
            category,
            brand,
            sizes,
            color,
            collections,
            material,
            gender,
            image,
            isFeatured,
            isPublished,
            tags,
            dimensions,
            weight,
            sku,
            user
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);

    } catch (err) {
        console.error("Create product failed:", err.message);
        res.status(500).json({ message: "Server Error" });
    }
});
// upadate by id and put api/user
router.put("/:id", protect, admin, async (req, res) => {
    try {
        const {
            name, description, price, discountPrice, countInStock,
            category, brand, sizes, color, collections,
            material, gender, image, isFeatured, isPublished,
            tags, dimensions, weight, sku, user,
        } = req.body;

        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product Not found" });
        }

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.discountPrice = discountPrice || product.discountPrice;
        product.countInStock = countInStock || product.countInStock;
        product.category = category || product.category;
        product.brand = brand || product.brand;
        product.sizes = sizes || product.sizes;
        product.color = color || product.color;
        product.collections = collections || product.collections;
        product.material = material || product.material;
        product.gender = gender || product.gender;
        product.image = image || product.image;
        product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;
        product.isPublished = isPublished !== undefined ? isPublished : product.isPublished;
        product.tags = tags || product.tags;
        product.dimensions = dimensions || product.dimensions;
        product.weight = weight || product.weight;
        product.sku = sku || product.sku;
        product.user = user || product.user;

        const updatedProduct = await product.save();
        res.json(updatedProduct);

    } catch (err) {
        console.error("Update product failed:", err.message);
        res.status(500).json({ message: "Server Error" });
    }
});

// @routs get /A[i/products/new-arraivels]
// @Desce retrive latest 8 products 
// public
router.get("/new-arrivals", async (req, res) => {
    try {
        //    fatch 8 Products Data base]
        const newArraivels = await Product.find().sort({ created: -1 }).limit(8);
        res.json(newArraivels);

    } catch (error) {
        console.error(error)
        res.status(500).send("Server error")
    }

})







// @desc    Delete a product by ID
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        await product.deleteOne(); // Delete the product from DB
        res.json({ message: "Product deleted successfully" });

    } catch (err) {
        console.error("Delete product failed:", err.message);
        res.status(500).json({ message: "Server Error" });
    }
});

// @get the routs/api/products
// add discriptions quri 
// accses public
// @desc    Get all products with filters
// @route   GET /api/products
// @access  Public
router.get("/", async (req, res) => {
    try {
        const {
            collections,
            size,
            gender,
            color,
            minPrice,
            maxPrice,
            sortby,
            search,
            category,
            material,
            brand,
            limit,
        } = req.query;

        let query = {};

        // Filter logic
        if (collections && collections.toLowerCase() !== "all") {
            query.collections = { $in: collections.split(",") };
        }

        if (category && category.toLowerCase() !== "all") {
            query.category = category;
        }

        if (material) {
            query.material = { $in: material.split(",") };
        }

        if (brand) {
            query.brand = { $in: brand.split(",") };
        }

        if (size) {
            query.sizes = { $in: size.split(",") }; // fixed: 'sizes' not 'size'
        }

        if (color) {
            query.color = { $in: color.split(",") };
        }

        if (gender) {
            query.gender = gender;
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { tags: { $regex: search, $options: "i" } },
            ];
        }

        // Sorting
        let sort = {};
        if (sortby) {
            switch (sortby) {
                case " priceAsc":
                    sort = { price: 1 };
                    break;
                case "PriceDesc":
                    sort = { price: -1 }
                    break;
                case "popularity":
                    sort = { rating: -1 }
                    break;
                default:
                    break;

            }
        }
        // featch data 
        let products = await Product.find(query)
            .sort(sort)
            .limit(Number(limit) || 0)
        // populate category if it's ref
        res.json(products);
    } catch (err) {
        console.error("Get products failed:", err.message);
        res.status(500).send({ message: "Server Error" });
    }
});

// @routGet Request
// asscess Public
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: "Product ot Found" })
        }
    } catch (err) {
        console.error(err);
        res.status(500).send("server Error")
    }
})
// @routes  GET Api/similer
// a
router.get("/similar/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: " Product not Found" });


        }
        const similarProducts = await Product.find({
            _id: { $ne: id },
            gender: product.gender,
            category: product.category,

        }).limit(4)
        res.json(similarProducts);


    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error")

    }
});



module.exports = router;
