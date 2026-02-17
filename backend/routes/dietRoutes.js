const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Meal = require("../models/Meal");

// Add meal (protected)
router.post("/add", auth, async (req, res) => {
  try {
    const { name, calories, macros } = req.body;
    const meal = new Meal({
      userId: req.user.id,
      name,
      calories,
      macros
    });
    await meal.save();
    res.json(meal);
  } catch (err) {
    console.error(err.message); res.status(500).send("Server error");
  }
});

// Get meals for user
router.get("/", auth, async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(meals);
  } catch (err) {
    console.error(err.message); res.status(500).send("Server error");
  }
});

module.exports = router;
