const Campaign = require("../Models/Campaign");

// GET all campaigns
const getCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find();
    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET campaign by ID
const getCampaignById = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }
    res.json(campaign);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE campaign
const createCampaign = async (req, res) => {
  try {
    const campaign = new Campaign(req.body);
    const savedCampaign = await campaign.save();
    res.status(201).json(savedCampaign);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCampaign = async (req, res) => {
  try {
    console.log("DELETE PARAMS:", req.params);

    const id = req.params.id.trim(); // 🔥 FIX
    console.log("DELETE ID:", id);

    const deletedCampaign = await Campaign.findByIdAndDelete(id);

    if (!deletedCampaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    res.json({ message: "Campaign deleted successfully" });
  } catch (error) {
    console.error("❌ DELETE ERROR FULL:");
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  getCampaigns,
  getCampaignById,
  createCampaign,
  deleteCampaign
};
