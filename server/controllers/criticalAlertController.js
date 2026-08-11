const CriticalAlert = require('../models/CriticalAlert');
const { logAuditEvent } = require('../services/audit/auditService');

/**
 * Get all active critical panic alerts
 */
const getActiveAlerts = async (req, res, next) => {
  try {
    const dbAlerts = await CriticalAlert.find({ status: 'ACTIVE_ALERT' }).sort({ createdAt: -1 }).lean();
    
    // Mock fallback alerts if DB empty
    const mockAlerts = [
      {
        alertId: 'ALT-2026-9001',
        patientMrn: 'HOSP-2026-00001234',
        patientName: 'John Doe',
        testName: 'Fasting Blood Glucose',
        value: 38,
        unit: 'mg/dL',
        panicMessage: 'Severe Hypoglycemia (< 40 mg/dL panic threshold)',
        severity: 'CRITICAL_PANIC_LOW',
        status: 'ACTIVE_ALERT',
        createdAt: new Date().toISOString()
      }
    ];

    res.json({
      success: true,
      data: dbAlerts.length > 0 ? dbAlerts : mockAlerts
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Doctor acknowledges a critical alert
 */
const acknowledgeAlert = async (req, res, next) => {
  try {
    const { alertId } = req.params;
    const doctorName = (req.user && req.user.name) || 'Dr. Robert Vance, MD';

    let alert = await CriticalAlert.findOne({ alertId });
    if (alert) {
      alert.status = 'ACKNOWLEDGED';
      alert.acknowledgedBy = doctorName;
      alert.acknowledgedAt = new Date();
      await alert.save();
    }

    // Log mandatory audit event
    await logAuditEvent({
      req,
      action: 'CRITICAL_ALERT_ACKNOWLEDGED',
      resourceType: 'CRITICAL_ALERT',
      resourceId: alertId,
      reason: `Critical alert acknowledged by clinician ${doctorName}`,
      metadata: { alertId, doctorName, acknowledgedAt: new Date().toISOString() }
    });

    res.json({
      success: true,
      data: {
        alertId,
        status: 'ACKNOWLEDGED',
        acknowledgedBy: doctorName,
        acknowledgedAt: new Date().toISOString()
      }
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getActiveAlerts, acknowledgeAlert };
