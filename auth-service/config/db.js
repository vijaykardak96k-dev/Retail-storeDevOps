const mongoose = require("mongoose");
const config = require("../../credentials/config");

async function connectDB() {
  try {
    await mongoose.connect(config.MONGODB_URL);
    console.log(`[auth-service] MongoDB connected -> ${config.MONGODB_URL}`);
  } catch (err) {
    console.error("[auth-service] MongoDB connection error:", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
