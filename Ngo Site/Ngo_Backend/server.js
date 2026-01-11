const path = require("path");

// 🔥 FORCE dotenv to load THIS exact file
require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// DEBUG
console.log("DEBUG MONGO_URI:", process.env.MONGO_URI);

// connect db
connectDB();

// routes
app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/campaigns", require("./Routes/campaignRoutes"));
app.use("/api/donations", require("./Routes/donationRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
