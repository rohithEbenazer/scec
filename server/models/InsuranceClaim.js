const mongoose = require("mongoose");
const claimSchema = new mongoose.Schema({
  claimId: { type: String, default: () => `CLM-${Date.now()}`, unique: true },
  patientMrn: { type: String, required: true, index: true },
  patientName: { type: String },
  insurerName: { type: String, required: true },
  policyNumber: { type: String, required: true },
  policyType: { type: String, enum: ["INDIVIDUAL","GROUP","GOVERNMENT","OTHER"], default: "INDIVIDUAL" },
  encounterId: { type: String },
  diagnoses: [String],
  procedures: [String],
  amount: { type: Number, required: true },
  approvedAmount: { type: Number },
  settledAmount: { type: Number },
  status: { type: String, enum: ["DRAFT","SUBMITTED","UNDER_REVIEW","APPROVED","REJECTED","SETTLED","APPEALED"], default: "DRAFT" },
  submittedAt: { type: Date },
  reviewedAt: { type: Date },
  settledAt: { type: Date },
  rejectionReason: { type: String },
  appealReason: { type: String },
  submittedBy: { type: String },
  notes: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("InsuranceClaim", claimSchema);
