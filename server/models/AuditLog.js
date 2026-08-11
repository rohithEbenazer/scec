const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema(
  {
    tenantId: { type: String, default: 'global', index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    action: { type: String, required: true, index: true },
    resource: { type: String, required: true },
    resourceId: String,
    ipAddress: { type: String, default: '127.0.0.1' },
    userAgent: { type: String, default: 'Internal System' },
    timestamp: { type: String, default: () => new Date().toISOString() },
    details: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

module.exports = mongoose.model('AuditLog', AuditLogSchema);
