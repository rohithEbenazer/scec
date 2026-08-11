const mongoose = require("mongoose");
const bedSchema = new mongoose.Schema({
  bedId: { type: String, required: true, unique: true },
  ward: { type: String, required: true, enum: ["ICU", "GENERAL", "MATERNITY", "PEDIATRIC", "EMERGENCY", "PRIVATE"] },
  floor: { type: Number, default: 1 },
  roomNumber: { type: String },
  bedNumber: { type: String, required: true },
  status: { type: String, enum: ["AVAILABLE", "OCCUPIED", "CLEANING", "RESERVED", "MAINTENANCE"], default: "AVAILABLE" },
  currentPatientMrn: { type: String, default: null },
  currentPatientName: { type: String, default: null },
  admittedAt: { type: Date, default: null },
  expectedDischarge: { type: Date, default: null },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("Bed", bedSchema);
