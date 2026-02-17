const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Public: list all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error(err.message); res.status(500).send("Server error");
  }
});

// Admin: add product (for seeding or admin UI) - no auth here for simplicity
router.post("/add", async (req, res) => {
  try {
    const { name, description, price, image, category } = req.body;
    const p = new Product({ name, description, price, image, category });
    await p.save();
    res.json(p);
  } catch (err) {
    console.error(err.message); res.status(500).send("Server error");
  }
});

module.exports = router;
