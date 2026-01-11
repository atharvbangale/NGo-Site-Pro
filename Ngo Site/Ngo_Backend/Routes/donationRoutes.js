const express = require("express");
const router = express.Router();

const authMiddleware = require("../Middleware/authMiddleware");
const {
  createDonation,
  getAllDonations,
} = require("../Controllers/donationController");

// PUBLIC
router.post("/", createDonation);

// ADMIN
router.get("/", authMiddleware, getAllDonations);

module.exports = router;
