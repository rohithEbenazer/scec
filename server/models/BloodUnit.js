const mongoose = require("mongoose");
const bloodUnitSchema = new mongoose.Schema({
  unitId: { type: String, required: true, unique: true },
  bloodGroup: { type: String, enum: ["A+","A-","B+","B-","AB+","AB-","O+","O-"], required: true },
  component: { type: String, enum: ["WHOLE_BLOOD","PACKED_RBC","FRESH_FROZEN_PLASMA","PLATELETS","CRYOPRECIPITATE"], default: "PACKED_RBC" },
  volume: { type: Number, default: 350 },
  donorId: { type: String },
  collectedAt: { type: Date, required: true },
  expiryDate: { type: Date, required: true },
  location: { type: String, default: "Blood Bank Main" },
  status: { type: String, enum: ["AVAILABLE","QUARANTINE","RESERVED","ISSUED","DISCARDED","EXPIRED"], default: "QUARANTINE" },
  issuedToMrn: { type: String },
  issuedAt: { type: Date },
  crossMatchedWith: { type: String },
  testResults: { hiv: Boolean, hbsAg: Boolean, hcv: Boolean, vdrl: Boolean, malaria: Boolean },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("BloodUnit", bloodUnitSchema);
