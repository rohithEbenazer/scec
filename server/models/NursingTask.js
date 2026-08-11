const mongoose = require("mongoose");
const nursingTaskSchema = new mongoose.Schema({
  taskId: { type: String, default: () => `TASK-${Date.now()}`, unique: true },
  patientMrn: { type: String, required: true, index: true },
  patientName: { type: String },
  ward: { type: String },
  taskType: { type: String, enum: ["VITALS", "MEDICATION", "DRESSING", "LAB_COLLECTION", "IV_LINE", "CATHETER", "FEEDING", "PHYSIOTHERAPY", "OTHER"], default: "OTHER" },
  description: { type: String, required: true },
  priority: { type: String, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"], default: "MEDIUM" },
  dueAt: { type: Date },
  completedAt: { type: Date },
  completedBy: { type: String },
  status: { type: String, enum: ["PENDING", "IN_PROGRESS", "COMPLETED", "CANCELLED"], default: "PENDING" },
  notes: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("NursingTask", nursingTaskSchema);
