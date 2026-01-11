const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  goalAmount: {
    type: Number,
    required: true
  },
  currentAmount: {
    type: Number,
    default: 0
  },
  // Add the image field here
  image: {
    type: String, 
  },
  category: {
    type: String,
  }
});

module.exports = mongoose.model("Campaign", campaignSchema);