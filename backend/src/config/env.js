
require("dotenv").config();

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
  mongoUri: process.env.MONGODB_URI || "",
  aiServiceUrl: process.env.AI_SERVICE_URL || "http://localhost:8000"
};

module.exports = config;
