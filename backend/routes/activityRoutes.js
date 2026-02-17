const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Activity = require("../models/Activity");

// Create activity (protected)
router.post("/add", auth, async (req, res) => {
  try {
    const { type, duration, calories } = req.body;
    const activity = new Activity({
      userId: req.user.id,
      type,
      duration,
      calories
    });
    await activity.save();
    res.json(activity);
  } catch (err) {
    console.error(err.message); res.status(500).send("Server error");
  }
});

// Get activities for user
router.get("/", auth, async (req, res) => {
  try {
    const activities = await Activity.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(activities);
  } catch (err) {
    console.error(err.message); res.status(500).send("Server error");
  }
});

module.exports = router;
