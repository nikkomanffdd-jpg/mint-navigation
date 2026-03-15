const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    name: {
      en: { type: String, required: true },
      am: { type: String, required: true },
      om: { type: String, required: true },
    },
    description: {
      en: { type: String, required: true },
      am: { type: String, required: true },
      om: { type: String, required: true },
    },
    building: {
      type: String,
      enum: ["A", "B"],
      required: true,
    },
    floor: { type: Number, required: true },
    room: { type: String, required: true },
    directions: {
      en: { type: String, required: true },
      am: { type: String, required: true },
      om: { type: String, required: true },
    },
    services: {
      en: [String],
      am: [String],
      om: [String],
    },
    contact: String,
    email: String,
    walkingTime: String,
    icon: String,
    image: String,
    head: String,
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Department", departmentSchema);
