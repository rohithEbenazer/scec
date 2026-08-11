const mongoose = require("mongoose");
const bloodRequestSchema = new mongoose.Schema({
  requestId: { type: String, default: () => `BREQ-${Date.now()}`, unique: true },
  patientMrn: { type: String, required: true },
  patientName: { type: String },
  bloodGroup: { type: String, required: true },
  component: { type: String, required: true },
  units: { type: Number, required: true, default: 1 },
  urgency: { type: String, enum: ["ROUTINE","URGENT","EMERGENCY"], default: "ROUTINE" },
  requestedBy: { type: String },
  department: { type: String },
  indication: { type: String },
  status: { type: String, enum: ["PENDING","CROSSMATCHED","ISSUED","COMPLETED","CANCELLED"], default: "PENDING" },
  issuedUnits: [{ type: String }],
  crossMatchResult: { type: String, enum: ["COMPATIBLE","INCOMPATIBLE","PENDING"], default: "PENDING" },
  issuedAt: { type: Date },
  issuedBy: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("BloodRequest", bloodRequestSchema);
