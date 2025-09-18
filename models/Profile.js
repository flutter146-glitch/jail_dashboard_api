const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
  role: { type: String, enum: ["SI", "DG"], required: true },
  name: { type: String, required: true },
  email: { type: String, unique: true },
  phone: String,
  designation: String,
  department: String,
  address: String,
  photoUrl: String
}, { timestamps: true });

module.exports = mongoose.model("Profile", ProfileSchema);
