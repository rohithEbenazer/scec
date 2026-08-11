const mongoose = require("mongoose");
const bgSchema = new mongoose.Schema({
  accessId: { type: String, default: () => `BGA-${Date.now()}`, unique: true },
  userId: { type: String, required: true },
  userName: { type: String },
  userRole: { type: String },
  patientMrn: { type: String, required: true },
  reason: { type: String, required: true, minlength: 20 },
  grantedAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 30 * 60000) },
  isActive: { type: Boolean, default: true },
  revokedAt: { type: Date },
  revokedBy: { type: String },
  reviewed: { type: Boolean, default: false },
  reviewedBy: { type: String },
  reviewNote: { type: String },
  ipAddress: { type: String },
  accessLog: [{ action: String, timestamp: { type: Date, default: Date.now }, resource: String }],
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("BreakGlassAccess", bgSchema);
