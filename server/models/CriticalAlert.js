const mongoose = require("mongoose");
const criticalAlertSchema = new mongoose.Schema({
  alertId: { type: String, default: () => `ALERT-${Date.now()}`, unique: true },
  patientMrn: { type: String, required: true, index: true },
  patientName: { type: String },
  testName: { type: String, required: true },
  value: { type: String, required: true },
  unit: { type: String },
  referenceRange: { type: String },
  severity: { type: String, enum: ["CRITICAL_HIGH", "CRITICAL_LOW", "PANIC", "CRITICAL"], default: "CRITICAL" },
  status: { type: String, enum: ["ACTIVE", "ACKNOWLEDGED", "ESCALATED", "RESOLVED"], default: "ACTIVE" },
  reportId: { type: String },
  notifiedDoctor: { type: String },
  notifiedAt: { type: Date },
  acknowledgedBy: { type: String },
  acknowledgedAt: { type: Date },
  acknowledgementNote: { type: String },
  escalatedAt: { type: Date },
  escalatedTo: { type: String },
  escalationReason: { type: String },
  resolvedAt: { type: Date },
  resolvedBy: { type: String },
  autoEscalateAfterMinutes: { type: Number, default: 30 },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("CriticalAlert", criticalAlertSchema);
