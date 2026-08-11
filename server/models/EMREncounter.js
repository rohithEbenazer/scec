const mongoose = require('mongoose');

const emrEncounterSchema = new mongoose.Schema({
  encounterId: {
    type: String,
    required: true,
    unique: true,
    default: () => `ENC-2026-${Math.floor(10000 + Math.random() * 90000)}`
  },
  patientMrn: { type: String, required: true, index: true },
  doctorName: { type: String, required: true },
  department: { type: String, required: true },
  encounterDate: { type: String, default: () => new Date().toISOString().split('T')[0] },
  vitals: {
    bloodPressure: { type: String, default: '120/80 mmHg' },
    pulseRate: { type: Number, default: 72 },
    temperatureF: { type: Number, default: 98.6 },
    spO2: { type: Number, default: 98 },
    weightKg: { type: Number, default: 70 }
  },
  chiefComplaint: { type: String, required: true },
  clinicalExamination: { type: String },
  assessmentDiagnosis: { type: String, required: true },
  labOrders: [{
    testName: String,
    status: { type: String, default: 'ORDERED' }
  }],
  prescriptions: [{
    medicationName: String,
    dosage: String,
    frequency: String,
    durationDays: Number
  }],
  followUpDate: { type: String },
  version: { type: Number, default: 1 },
  tenantId: { type: String, default: 'default-hospital' }
}, {
  timestamps: true
});

module.exports = mongoose.model('EMREncounter', emrEncounterSchema);
