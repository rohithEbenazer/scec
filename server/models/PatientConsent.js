const mongoose = require("mongoose");
const consentSchema = new mongoose.Schema({
  patientMrn: { type: String, required: true, index: true },
  type: { type: String, enum: ["TREATMENT", "DATA_SHARING", "AI_PROCESSING", "RESEARCH", "COMMUNICATION"], required: true },
  status: { type: String, enum: ["GRANTED", "WITHDRAWN", "PENDING"], default: "PENDING" },
  version: { type: String, default: "1.0" },
  acceptedAt: { type: Date },
  withdrawnAt: { type: Date },
  method: { type: String, enum: ["DIGITAL", "PAPER", "VERBAL"], default: "DIGITAL" },
  policyVersion: { type: String, default: "SCEC-POLICY-2026-v1" },
  recordedBy: { type: String },
  notes: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("PatientConsent", consentSchema);
