const mongoose = require("mongoose");
const notificationSchema = new mongoose.Schema({
  userId: { type: String },
  userRole: { type: String },
  type: { type: String, enum: ["CRITICAL_LAB", "APPOINTMENT", "REPORT_READY", "PRESCRIPTION", "PAYMENT", "LOW_STOCK", "BED_AVAILABLE", "DOCTOR_REVIEW", "EMERGENCY", "SYSTEM"], default: "SYSTEM" },
  title: { type: String, required: true },
  body: { type: String },
  linkedId: { type: String },
  linkedType: { type: String },
  read: { type: Boolean, default: false },
  priority: { type: String, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"], default: "MEDIUM" }
}, { timestamps: true });
module.exports = mongoose.model("Notification", notificationSchema);
