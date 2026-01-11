const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  registerUser,
  login
} = require("../Controllers/authController"); // Make sure path is correct

// -------------------------
// Routes
// -------------------------

// One-time admin registration
router.post("/register-admin", registerAdmin);

// Normal user registration
router.post("/register-user", registerUser);

// Login (admin or user)
router.post("/login", login);

module.exports = router;
