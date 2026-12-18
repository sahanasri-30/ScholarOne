
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const config = require("./config/env");

const healthRoutes = require("./routes/health.routes");
const notFound = require("./middleware/notFound.middleware");
const errorHandler = require("./middleware/error.middleware");

const app = express();

// Security headers
app.use(helmet());

// Frontend access
app.use(cors({
  origin: config.frontendUrl
}));

// Request parsing
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({
  extended: true,
  limit: "1mb"
}));

// API rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
});

app.use("/api", limiter);

// Health check
app.use("/api/health", healthRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
