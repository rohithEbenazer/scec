const EmergencyCase = require("../models/EmergencyCase");

const getActiveCases = async (req, res) => {
  try {
    const cases = await EmergencyCase.find({ status: { $nin: ["DISCHARGED", "TRANSFERRED", "DECEASED"] } }).sort({ triageLevel: 1, arrivalTime: 1 }).lean();
    const summary = { critical: cases.filter(c=>c.triageLevel==="RED").length, waiting: cases.filter(c=>c.status==="WAITING").length, inTreatment: cases.filter(c=>c.status==="IN_TREATMENT").length, total: cases.length };
    res.json({ success: true, data: cases, summary });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const registerCase = async (req, res) => {
  try {
    const emgCase = new EmergencyCase(req.body);
    await emgCase.save();
    res.status(201).json({ success: true, data: emgCase });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const setTriage = async (req, res) => {
  try {
    // HUMAN ONLY - AI never sets triage level
    const { triageLevel, triageSetBy, vitals } = req.body;
    const emgCase = await EmergencyCase.findByIdAndUpdate(req.params.id, { triageLevel, triageSetBy, vitals, status: "WAITING" }, { new: true });
    if (!emgCase) return res.status(404).json({ success: false, message: "Case not found" });
    res.json({ success: true, data: emgCase });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const assignDoctor = async (req, res) => {
  try {
    const { assignedDoctor, assignedBed } = req.body;
    const emgCase = await EmergencyCase.findByIdAndUpdate(req.params.id, { assignedDoctor, assignedBed, status: "IN_TREATMENT" }, { new: true });
    if (!emgCase) return res.status(404).json({ success: false, message: "Case not found" });
    res.json({ success: true, data: emgCase });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const updateStatus = async (req, res) => {
  try {
    const emgCase = await EmergencyCase.findByIdAndUpdate(req.params.id, { status: req.body.status, notes: req.body.notes }, { new: true });
    res.json({ success: true, data: emgCase });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getActiveCases, registerCase, setTriage, assignDoctor, updateStatus };
