const AIReview = require('../models/AIReview');
const { logAuditEvent } = require('../services/audit/auditService');

/**
 * Doctor submits review decision (APPROVED, EDITED, REJECTED) for AI generated report analysis
 */
const submitDoctorReview = async (req, res, next) => {
  try {
    const { reportId, decision, reviewNotes, editedOutput } = req.body;
    const doctorName = (req.user && req.user.name) || 'Dr. Robert Vance, MD';
    const doctorId = (req.user && req.user.id) || 'DOC-1001';

    if (!['APPROVED', 'EDITED', 'REJECTED'].includes(decision)) {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_DECISION', message: "Decision must be 'APPROVED', 'EDITED', or 'REJECTED'." }
      });
    }

    const reviewRecord = new AIReview({
      reportId: reportId || `REP-${Date.now()}`,
      doctorId,
      doctorName,
      decision,
      aiGeneratedOutput: editedOutput || { note: 'Standard AI analysis reviewed' },
      editedOutput,
      reviewNotes,
      reviewedAt: new Date()
    });

    await reviewRecord.save();

    // Audit log doctor sign-off
    await logAuditEvent({
      req,
      action: 'DOCTOR_REVIEW',
      resourceType: 'AI_REPORT_REVIEW',
      resourceId: reviewRecord.reviewId,
      reason: `Physician decision '${decision}' recorded by ${doctorName}`,
      metadata: { reportId, decision, doctorName }
    });

    res.json({
      success: true,
      data: reviewRecord
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitDoctorReview };
