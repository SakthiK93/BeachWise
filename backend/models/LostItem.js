const mongoose = require("mongoose");

const lostItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: ["Lost", "Found"],
      required: true
    },

    category: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    date: {
      type: String,
      required: true
    },

    time: {
      type: String,
      default: "Not specified"
    },

    image: {
      type: String,
      default: ""
    },

    contact: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Active", "Claimed", "Resolved"],
      default: "Active"
    },

    claimedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    claimNotes: {
      type: String,
      default: ""
    },

    claimedAt: {
      type: Date,
      default: null
    },

    coordinates: {
      latitude: {
        type: Number,
        default: null
      },
      longitude: {
        type: Number,
        default: null
      }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("LostItem", lostItemSchema);