const MedicationAdministration = require("../models/MedicationAdministration");

const getMAR = async (req, res) => {
  try {
    const records = await MedicationAdministration.find({ patientMrn: req.params.mrn }).sort({ scheduledAt: 1 }).lean();
    res.json({ success: true, data: records, count: records.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const scheduleMAR = async (req, res) => {
  try {
    const record = new MedicationAdministration(req.body);
    await record.save();
    res.status(201).json({ success: true, data: record });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const administerMAR = async (req, res) => {
  try {
    const { status, administeredBy, reason, notes } = req.body;
    const record = await MedicationAdministration.findByIdAndUpdate(req.params.id, { status, administeredBy, reason, notes, administeredAt: status === "GIVEN" ? new Date() : undefined }, { new: true });
    if (!record) return res.status(404).json({ success: false, message: "Record not found" });
    res.json({ success: true, data: record });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getMAR, scheduleMAR, administerMAR };
