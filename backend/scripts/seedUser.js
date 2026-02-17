const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

mongoose
  .connect("mongodb://127.0.0.1:27017/healthsync")
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log("DB Error:", err));

async function seedUser() {
  try {
    await User.deleteMany(); // clear old users

    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.create({
      name: "Test User",
      email: "test@test.com",
      passwordHash: hashedPassword,
    });

    console.log("User created: test@test.com / 123456");

    process.exit();
  } catch (err) {
    console.log("Seed Error:", err);
    process.exit(1);
  }
}

seedUser();