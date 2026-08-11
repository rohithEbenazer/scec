const mongoose = require("mongoose");
const donorSchema = new mongoose.Schema({
  donorId: { type: String, default: () => `DONOR-${Date.now()}`, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  bloodGroup: { type: String, enum: ["A+","A-","B+","B-","AB+","AB-","O+","O-"], required: true },
  dateOfBirth: { type: Date },
  gender: { type: String, enum: ["Male","Female","Other"] },
  phone: { type: String },
  email: { type: String },
  address: { type: String },
  lastDonationDate: { type: Date },
  totalDonations: { type: Number, default: 0 },
  isEligible: { type: Boolean, default: true },
  ineligibilityReason: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("BloodDonor", donorSchema);
