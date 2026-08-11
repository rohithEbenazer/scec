const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  appointmentId: {
    type: String,
    required: true,
    unique: true,
    default: () => `APT-2026-${Math.floor(1000 + Math.random() * 9000)}`
  },
  patientMrn: { type: String, required: true, index: true },
  patientName: { type: String, required: true },
  department: { type: String, required: true },
  doctorName: { type: String, required: true },
  appointmentDate: { type: String, required: true },
  slotTime: { type: String, required: true },
  tokenNumber: { type: Number, required: true },
  status: {
    type: String,
    enum: ['SCHEDULED', 'CHECKED_IN', 'IN_CONSULTATION', 'COMPLETED', 'CANCELLED', 'NO_SHOW'],
    default: 'SCHEDULED'
  },
  type: { type: String, enum: ['OPD', 'FOLLOW_UP', 'LAB_COLLECTION', 'EMERGENCY'], default: 'OPD' },
  tenantId: { type: String, default: 'default-hospital' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Appointment', appointmentSchema);
