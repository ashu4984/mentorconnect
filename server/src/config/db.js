// src/config/db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    console.error(`   Check: 1) MONGO_URI in .env  2) IP whitelist on Atlas  3) Username/password`);
    process.exit(1);
  }
};

export default connectDB;
