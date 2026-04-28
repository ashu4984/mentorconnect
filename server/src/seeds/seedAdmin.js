import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

const MONGODB_URI = process.env.MONGO_URI;

// Admin credentials
const ADMIN_EMAIL = "admin@mentorconnect.com";
const ADMIN_PASSWORD = "admin123";

async function seedAdmin() {
  try {
    console.log("👑 Starting admin seed...");

    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Delete any existing admin to start fresh
    await User.deleteOne({ email: ADMIN_EMAIL });
    console.log("🗑️  Cleared existing admin (if any)...");

    // Create new admin — the User model pre-save hook handles password hashing
    console.log("📝 Creating new admin account...");
    await User.create({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,  // plain text — model hashes it automatically
      role: "admin",
      isApproved: true,
      isActive: true,
      profile: {
        fullName: "Admin User",
        phone: "+1-555-000-0000",
        bio: "Platform Administrator",
      },
    });
    console.log("✅ New admin account created!");

    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("👑 Admin Credentials:");
    console.log(`   Email:    ${ADMIN_EMAIL}`);
    console.log(`   Password: ${ADMIN_PASSWORD}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding admin:", error);
    process.exit(1);
  }
}

seedAdmin();
