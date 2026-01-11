const express = require("express");
const router = express.Router();

const authMiddleware = require("../Middleware/authMiddleware");
const {
  getCampaigns,
  getCampaignById,
  createCampaign,
  deleteCampaign
} = require("../Controllers/campaignController");

// PUBLIC
router.get("/", getCampaigns);
router.get("/:id", getCampaignById);

// ADMIN
router.post("/", authMiddleware, createCampaign);
router.delete("/:id", authMiddleware, deleteCampaign);

module.exports = router;
