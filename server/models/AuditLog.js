const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  auditId: {
    type: String,
    required: true,
    unique: true,
    default: () => `AUD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`
  },
  actorId: { type: String, required: true },
  actorRole: { type: String, required: true },
  action: {
    type: String,
    enum: [
      'LOGIN', 'LOGOUT', 'VIEW_PATIENT', 'VIEW_REPORT', 'DOWNLOAD_REPORT',
      'UPLOAD_REPORT', 'AI_ANALYSIS', 'DOCTOR_REVIEW', 'PRESCRIPTION_CREATED',
      'PRESCRIPTION_MODIFIED', 'ROLE_CHANGED', 'BREAK_GLASS_ACCESS', 'CRITICAL_ALERT_ACKNOWLEDGED'
    ],
    required: true
  },
  resourceType: { type: String, required: true },
  resourceId: { type: String, required: true },
  ipAddress: { type: String, default: '127.0.0.1' },
  userAgent: { type: String, default: 'Internal Application Server' },
  reason: { type: String },
  metadata: { type: Object },
  timestamp: { type: Date, default: Date.now }
}, {
  timestamps: true
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
