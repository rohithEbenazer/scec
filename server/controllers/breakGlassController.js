const { logAuditEvent } = require('../services/audit/auditService');

/**
 * Break-Glass Emergency Access Controller
 * Allows clinicians emergency access to patient records for unconscious or acute emergency cases.
 * Requires mandatory emergency justification reason and triggers immediate high-priority audit logs.
 */
const initiateBreakGlassAccess = async (req, res, next) => {
  try {
    const { patientMrn, emergencyReason } = req.body;

    if (!patientMrn || !emergencyReason || emergencyReason.trim().length < 10) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_BREAK_GLASS_REASON',
          message: 'Break-glass access requires a valid, detailed emergency justification reason (minimum 10 characters).'
        }
      });
    }

    // Log mandatory high-priority audit event
    const auditRecord = await logAuditEvent({
      req,
      action: 'BREAK_GLASS_ACCESS',
      resourceType: 'PATIENT_RECORD',
      resourceId: patientMrn,
      reason: emergencyReason,
      metadata: {
        accessGrantedAt: new Date().toISOString(),
        temporaryAccessDurationMinutes: 60,
        patientMrn
      }
    });

    res.json({
      success: true,
      data: {
        accessGranted: true,
        patientMrn,
        temporaryAccessToken: `BG-SESSION-${Date.now()}`,
        expiresInMinutes: 60,
        auditLogId: auditRecord ? auditRecord.auditId : 'AUD-LOCAL-OK',
        warningBanner: 'BREAK-GLASS EMERGENCY ACCESS ACTIVATED: This action has been permanently recorded in the hospital compliance audit log and reported to the Chief Medical Officer.'
      }
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { initiateBreakGlassAccess };
