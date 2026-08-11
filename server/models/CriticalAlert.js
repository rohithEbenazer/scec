const mongoose = require('mongoose');

const criticalAlertSchema = new mongoose.Schema({
  alertId: {
    type: String,
    required: true,
    unique: true,
    default: () => `ALT-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`
  },
  patientMrn: { type: String, required: true, index: true },
  patientName: { type: String, required: true },
  testName: { type: String, required: true },
  value: { type: Number, required: true },
  unit: { type: String, required: true },
  panicMessage: { type: String, required: true },
  severity: { type: String, enum: ['CRITICAL_PANIC_LOW', 'CRITICAL_PANIC_HIGH', 'HIGH'], default: 'CRITICAL_PANIC_HIGH' },
  notifiedTo: [{ doctorName: String, role: String }],
  acknowledgedBy: { type: String },
  acknowledgedAt: { type: Date },
  status: { type: String, enum: ['ACTIVE_ALERT', 'ACKNOWLEDGED', 'ESCALATED', 'RESOLVED'], default: 'ACTIVE_ALERT' },
  tenantId: { type: String, default: 'default-hospital' }
}, {
  timestamps: true
});

module.exports = mongoose.model('CriticalAlert', criticalAlertSchema);
