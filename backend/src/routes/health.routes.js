
const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    service: "ScholarOne Backend",
    status: "connected",
    message: "Backend is running successfully"
  });
});

module.exports = router;
