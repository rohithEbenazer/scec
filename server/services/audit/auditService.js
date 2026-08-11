const AuditLog = require('../../models/AuditLog');

/**
 * Audit Service for Immutable Medical Traceability
 */
async function logAuditEvent({ req, action, resourceType, resourceId, reason, metadata }) {
  try {
    const actorId = (req && req.user && req.user.id) || 'SYSTEM_OPERATOR';
    const actorRole = (req && req.user && req.user.role) || 'SYSTEM';
    const ipAddress = (req && (req.ip || req.headers['x-forwarded-for'])) || '127.0.0.1';
    const userAgent = (req && req.headers['user-agent']) || 'Internal Platform Agent';

    const logEntry = new AuditLog({
      actorId,
      actorRole,
      action,
      resourceType,
      resourceId,
      ipAddress,
      userAgent,
      reason,
      metadata
    });

    await logEntry.save();
    console.log(`[AUDIT LOG] ${action} by ${actorRole}:${actorId} on ${resourceType}:${resourceId}`);
    return logEntry;
  } catch (err) {
    console.error('[AUDIT LOG ERROR]', err.message);
  }
}

module.exports = { logAuditEvent };
