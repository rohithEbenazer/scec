const PatientConsent = require("../models/PatientConsent");
const getConsents = async (req, res) => {
  try {
    const consents = await PatientConsent.find({ patientMrn: req.params.mrn }).lean();
    res.json({ success: true, data: consents });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const recordConsent = async (req, res) => {
  try {
    const { type, status, method, recordedBy, notes } = req.body;
    const existing = await PatientConsent.findOne({ patientMrn: req.params.mrn, type });
    if (existing) {
      existing.status = status; existing.method = method || existing.method; existing.recordedBy = recordedBy; existing.notes = notes;
      if (status === "GRANTED") existing.acceptedAt = new Date();
      if (status === "WITHDRAWN") existing.withdrawnAt = new Date();
      await existing.save();
      return res.json({ success: true, data: existing });
    }
    const consent = new PatientConsent({ patientMrn: req.params.mrn, type, status, method, recordedBy, notes, acceptedAt: status === "GRANTED" ? new Date() : undefined });
    await consent.save();
    res.status(201).json({ success: true, data: consent });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const withdrawConsent = async (req, res) => {
  try {
    const consent = await PatientConsent.findOneAndUpdate({ patientMrn: req.params.mrn, type: req.params.type }, { status: "WITHDRAWN", withdrawnAt: new Date() }, { new: true });
    res.json({ success: true, data: consent });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
module.exports = { getConsents, recordConsent, withdrawConsent };
