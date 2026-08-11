const mongoose = require("mongoose");
const labOrderSetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String, default: "General" },
  tests: [{ testName: String, loincCode: String, priority: { type: String, default: "ROUTINE" } }],
  department: { type: String, default: "Laboratory" },
  isActive: { type: Boolean, default: true },
  isDefault: { type: Boolean, default: false },
  createdBy: { type: String, default: "system" },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("LabOrderSet", labOrderSetSchema);
