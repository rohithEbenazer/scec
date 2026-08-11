const mongoose = require("mongoose");
const emergencySchema = new mongoose.Schema({
  caseId: { type: String, default: () => `EMG-${Date.now()}`, unique: true },
  patientName: { type: String, required: true },
  patientMrn: { type: String },
  age: { type: Number },
  gender: { type: String },
  contactPhone: { type: String },
  arrivalTime: { type: Date, default: Date.now },
  chiefComplaint: { type: String, required: true },
  triageLevel: { type: String, enum: ["RED", "ORANGE", "YELLOW", "GREEN", "BLACK"], default: "YELLOW" },
  triageSetBy: { type: String },
  vitals: { bloodPressure: String, pulseRate: Number, temperatureF: Number, spO2: Number, respiratoryRate: Number, gcs: Number },
  assignedDoctor: { type: String },
  assignedBed: { type: String },
  status: { type: String, enum: ["TRIAGING", "WAITING", "IN_TREATMENT", "ADMITTED", "DISCHARGED", "TRANSFERRED", "DECEASED"], default: "TRIAGING" },
  notes: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("EmergencyCase", emergencySchema);
