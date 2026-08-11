const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  mrn: {
    type: String,
    required: true,
    unique: true,
    index: true,
    default: () => `HOSP-2026-${Math.floor(100000 + Math.random() * 900000)}`
  },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dateOfBirth: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], default: 'O+' },
  contactPhone: { type: String, required: true },
  email: { type: String },
  emergencyContact: {
    name: { type: String },
    relationship: { type: String },
    phone: { type: String }
  },
  allergies: [{ type: String }],
  chronicConditions: [{ type: String }],
  insuranceProvider: { type: String, default: 'Self-Pay / Direct' },
  policyNumber: { type: String },
  tenantId: { type: String, default: 'default-hospital' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Patient', patientSchema);
