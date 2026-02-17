const mongoose = require("mongoose");

const MealSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  calories: { type: Number, default: 0 },
  macros: {
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fat: { type: Number, default: 0 }
  },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Meal", MealSchema);
