const mongoose = require("mongoose");
const crypto = require("crypto");
const labSampleSchema = new mongoose.Schema({
  sampleId: { type: String, default: () => `SMP-${Date.now()}`, unique: true },
  accessionNumber: { type: String, default: () => `ACC-${crypto.randomBytes(3).toString("hex").toUpperCase()}`, unique: true },
  patientMrn: { type: String, required: true, index: true },
  patientName: { type: String },
  orderId: { type: String },
  orderSetName: { type: String },
  sampleType: { type: String, enum: ["BLOOD", "URINE", "STOOL", "SPUTUM", "SWAB", "CSF", "BIOPSY", "OTHER"], default: "BLOOD" },
  tests: [{ testName: String, loincCode: String }],
  priority: { type: String, enum: ["ROUTINE", "URGENT", "STAT"], default: "ROUTINE" },
  collectedAt: { type: Date },
  collectedBy: { type: String },
  receivedAt: { type: Date },
  receivedBy: { type: String },
  status: { type: String, enum: ["ORDERED", "COLLECTED", "RECEIVED", "PROCESSING", "VERIFIED_TECH", "VERIFIED_PATH", "REPORTED", "REJECTED"], default: "ORDERED" },
  rejectionReason: { type: String },
  technician: { type: String },
  verifiedBy: { type: String },
  pathologistVerifiedBy: { type: String },
  pathologistVerifiedAt: { type: Date },
  turnaroundTimeMinutes: { type: Number },
  notes: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });

labSampleSchema.methods.calculateTAT = function() {
  if (this.createdAt && this.status === "REPORTED") {
    this.turnaroundTimeMinutes = Math.round((Date.now() - new Date(this.createdAt)) / 60000);
  }
};

module.exports = mongoose.model("LabSample", labSampleSchema);
