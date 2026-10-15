const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    beach: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      enum: [
        "Sports",
        "Cleaning",
        "Entertainment",
        "Environment",
        "Community",
        "Fitness",
        "Cultural",
        "Other"
      ],
      required: true
    },

    date: {
      type: String,
      required: true
    },

    time: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    organizer: {
      type: String,
      required: true
    },

    contact: {
      type: String,
      default: ""
    },

    image: {
      type: String,
      default: ""
    },

    registrationLink: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: ["Upcoming", "Completed", "Cancelled"],
      default: "Upcoming"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Event", eventSchema);