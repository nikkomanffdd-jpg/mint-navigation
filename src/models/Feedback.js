const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    department: {
      type: Number,
      ref: "Department",
      required: true,
    },
    building: {
      type: String,
      enum: ["A", "B"],
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: String,
    visitor: {
      type: String,
      default: "Anonymous",
    },
    status: {
      type: String,
      enum: ["pending", "published"],
      default: "published",
    },
    response: String,
    date: String,
    time: String,
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Feedback", feedbackSchema);
