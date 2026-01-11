const Donation = require("../Models/Donation");
const Campaign = require("../Models/Campaign");
const mongoose = require("mongoose");

// CREATE DONATION
const createDonation = async (req, res) => {
  try {
    let { name, amount, campaignId } = req.body;

    if (!name || !amount || !campaignId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ CLEAN campaignId (IMPORTANT FIX)
    campaignId = campaignId.trim();

    if (!mongoose.Types.ObjectId.isValid(campaignId)) {
      return res.status(400).json({ message: "Invalid campaign ID" });
    }

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    const donation = new Donation({
      name: name.trim(),
      amount: Number(amount),
      campaignId,
    });

    await donation.save();

    // Update campaign amount
    campaign.currentAmount += Number(amount);
    await campaign.save();

    res.status(201).json({
      message: "Donation successful",
      donation,
    });

  } catch (error) {
    console.error("DONATION ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET ALL DONATIONS (ADMIN)
const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().populate("campaignId", "title");
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createDonation,
  getAllDonations,
};
