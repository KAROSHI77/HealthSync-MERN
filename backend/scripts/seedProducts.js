require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");
const connectDB = require("../config/db");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB");

    const products = [
      { name: "Protein Powder", description: "Whey protein 1kg", price: 899, category: "supplements" },
      { name: "Yoga Mat", description: "Non-slip yoga mat", price: 499, category: "gear" },
      { name: "Healthy Snack Pack", description: "Low-sugar snack box", price: 199, category: "snacks" }
    ];

    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("Seeded products");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
