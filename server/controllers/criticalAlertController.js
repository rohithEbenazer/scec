const CriticalAlert = require("../models/CriticalAlert");
const { createNotification } = require("../services/notificationService");

const getActiveAlerts = async (req, res) => {
  try {
    const alerts = await CriticalAlert.find({ status: { $in: ["ACTIVE", "ESCALATED"] } }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: alerts, count: alerts.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createAlert = async (req, res) => {
  try {
    const alert = new CriticalAlert(req.body);
    await alert.save();
    await createNotification(req.body.notifiedDoctor, "CRITICAL_LAB", `CRITICAL: ${req.body.testName}`, `Patient ${req.body.patientMrn} — ${req.body.testName}: ${req.body.value} ${req.body.unit || ""}`, { priority: "CRITICAL", linkedId: alert.alertId, linkedType: "CriticalAlert" });
    res.status(201).json({ success: true, data: alert });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const acknowledgeAlert = async (req, res) => {
  try {
    const { acknowledgedBy, acknowledgementNote } = req.body;
    const alert = await CriticalAlert.findByIdAndUpdate(req.params.id, { status: "ACKNOWLEDGED", acknowledgedBy, acknowledgedAt: new Date(), acknowledgementNote }, { new: true });
    if (!alert) return res.status(404).json({ success: false, message: "Alert not found" });
    res.json({ success: true, data: alert });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const escalateAlert = async (req, res) => {
  try {
    const { escalatedTo, escalationReason } = req.body;
    const alert = await CriticalAlert.findByIdAndUpdate(req.params.id, { status: "ESCALATED", escalatedAt: new Date(), escalatedTo, escalationReason }, { new: true });
    if (!alert) return res.status(404).json({ success: false, message: "Alert not found" });
    await createNotification(escalatedTo, "CRITICAL_LAB", `ESCALATED CRITICAL: ${alert.testName}`, `Escalation for patient ${alert.patientMrn} — ${escalationReason}`, { priority: "CRITICAL" });
    res.json({ success: true, data: alert });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const resolveAlert = async (req, res) => {
  try {
    const alert = await CriticalAlert.findByIdAndUpdate(req.params.id, { status: "RESOLVED", resolvedAt: new Date(), resolvedBy: req.body.resolvedBy }, { new: true });
    res.json({ success: true, data: alert });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getAlertsByPatient = async (req, res) => {
  try {
    const alerts = await CriticalAlert.find({ patientMrn: req.params.mrn }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: alerts });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getActiveAlerts, createAlert, acknowledgeAlert, escalateAlert, resolveAlert, getAlertsByPatient };
