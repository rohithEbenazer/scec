const mongoose = require("mongoose");
const anomalySchema = new mongoose.Schema({
  userId: { type: String },
  userName: { type: String },
  anomalyType: { type: String, enum: ["MASS_ACCESS", "FAILED_LOGIN", "UNUSUAL_IP", "BREAK_GLASS_ABUSE", "BULK_DOWNLOAD", "AFTER_HOURS", "PRIVILEGE_ESCALATION"], required: true },
  severity: { type: String, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"], default: "MEDIUM" },
  description: { type: String },
  ipAddress: { type: String },
  detectedAt: { type: Date, default: Date.now },
  resolved: { type: Boolean, default: false },
  resolvedBy: { type: String },
  resolvedAt: { type: Date },
  metadata: { type: Object }
}, { timestamps: true });
module.exports = mongoose.model("SecurityAnomaly", anomalySchema);
