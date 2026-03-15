const mongoose = require("mongoose");
const Admin = require("../models/Admin");
require("dotenv").config();

const createInitialAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Check if admin exists
    const adminExists = await Admin.findOne({ username: "admin" });

    if (!adminExists) {
      await Admin.create({
        username: "admin",
        password: "admin123",
        email: "admin@mint.gov.et",
        role: "superadmin",
      });
      console.log("✅ Initial admin created");
    } else {
      console.log("ℹ️ Admin already exists");
    }

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

createInitialAdmin();
