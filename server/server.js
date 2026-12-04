import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from 'dotenv';
dotenv.config();

import app from "./src/app.js";
import connectDB from "./src/config/db.js";

const PORT = process.env.PORT || 5000;


console.log("Starting MongoDB connection...");

connectDB()
  .then(() => {
    console.log("MongoDB connection promise resolved");

    const server = app.listen(PORT, () => {
      console.log(`✅ SERVER STARTED ON PORT: ${PORT}`);
      console.log(`ENV: ${process.env.NODE_ENV}`);
    });

    process.on("unhandledRejection", (err) => {
      console.error("UNHANDLED REJECTION:", err.message);
      server.close(() => process.exit(1));
    });
  })
  .catch((error) => {
    console.error("Startup failed:", error.message);
  });
