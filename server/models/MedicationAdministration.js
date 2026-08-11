const mongoose = require("mongoose");
const marSchema = new mongoose.Schema({
  marId: { type: String, default: () => `MAR-${Date.now()}`, unique: true },
  patientMrn: { type: String, required: true, index: true },
  encounterId: { type: String },
  medicine: { type: String, required: true },
  dose: { type: String, required: true },
  route: { type: String, enum: ["ORAL", "IV", "IM", "SC", "TOPICAL", "INHALATION", "RECTAL", "OTHER"], default: "ORAL" },
  frequency: { type: String },
  scheduledAt: { type: Date, required: true },
  administeredAt: { type: Date },
  administeredBy: { type: String },
  status: { type: String, enum: ["PENDING", "GIVEN", "MISSED", "HELD", "REFUSED"], default: "PENDING" },
  reason: { type: String },
  notes: { type: String },
  prescribedBy: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("MedicationAdministration", marSchema);
