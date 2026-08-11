const BreakGlassAccess = require("../models/BreakGlassAccess");

const requestAccess = async (req, res) => {
  try {
    const { userId, userName, userRole, patientMrn, reason, ipAddress } = req.body;
    if (!reason || reason.length < 20) return res.status(400).json({ success: false, message: "Reason must be at least 20 characters." });
    const access = new BreakGlassAccess({ userId, userName, userRole, patientMrn, reason, ipAddress, expiresAt: new Date(Date.now() + 30 * 60000) });
    await access.save();
    console.warn(`[BREAK-GLASS] User ${userId} (${userRole}) accessed patient ${patientMrn}. Reason: ${reason}`);
    res.status(201).json({ success: true, data: access, message: "Break-glass access granted for 30 minutes. This access is audited." });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getActiveAccess = async (req, res) => {
  try {
    const now = new Date();
    const active = await BreakGlassAccess.find({ isActive: true, expiresAt: { $gt: now } }).lean();
    res.json({ success: true, data: active, count: active.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const revokeAccess = async (req, res) => {
  try {
    const access = await BreakGlassAccess.findByIdAndUpdate(req.params.id, { isActive: false, revokedAt: new Date(), revokedBy: req.body.revokedBy }, { new: true });
    res.json({ success: true, data: access });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getAllAccess = async (req, res) => {
  try {
    const records = await BreakGlassAccess.find().sort({ createdAt: -1 }).limit(100).lean();
    res.json({ success: true, data: records, count: records.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { requestAccess, getActiveAccess, revokeAccess, getAllAccess };
