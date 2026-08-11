const LabSample = require("../models/LabSample");

const listSamples = async (req, res) => {
  try {
    const { status, priority, mrn } = req.query;
    const query = {};
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (mrn) query.patientMrn = mrn;
    const samples = await LabSample.find(query).sort({ createdAt: -1 }).limit(100).lean();
    const summary = { ORDERED:0, COLLECTED:0, RECEIVED:0, PROCESSING:0, VERIFIED_TECH:0, VERIFIED_PATH:0, REPORTED:0, REJECTED:0 };
    samples.forEach(s => { if (summary[s.status] !== undefined) summary[s.status]++; });
    res.json({ success: true, data: samples, count: samples.length, summary });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createSample = async (req, res) => {
  try {
    const sample = new LabSample(req.body);
    await sample.save();
    res.status(201).json({ success: true, data: sample });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const updateStatus = async (req, res) => {
  try {
    const { status, collectedBy, receivedBy, technician, verifiedBy, pathologistVerifiedBy, rejectionReason, notes } = req.body;
    const update = { status, notes };
    const now = new Date();
    if (status === "COLLECTED") { update.collectedAt = now; update.collectedBy = collectedBy; }
    if (status === "RECEIVED") { update.receivedAt = now; update.receivedBy = receivedBy; }
    if (status === "PROCESSING") { update.technician = technician; }
    if (status === "VERIFIED_TECH") { update.verifiedBy = verifiedBy; }
    if (status === "VERIFIED_PATH") { update.pathologistVerifiedBy = pathologistVerifiedBy; update.pathologistVerifiedAt = now; }
    if (status === "REPORTED") { update.turnaroundTimeMinutes = req.body.turnaroundTimeMinutes; }
    if (status === "REJECTED") { update.rejectionReason = rejectionReason; }
    const sample = await LabSample.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!sample) return res.status(404).json({ success: false, message: "Sample not found" });
    res.json({ success: true, data: sample });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getSampleByAccession = async (req, res) => {
  try {
    const sample = await LabSample.findOne({ accessionNumber: req.params.accessionNumber }).lean();
    if (!sample) return res.status(404).json({ success: false, message: "Sample not found" });
    res.json({ success: true, data: sample });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { listSamples, createSample, updateStatus, getSampleByAccession };
