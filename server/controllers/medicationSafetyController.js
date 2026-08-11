const { runMedicationSafetyCheck } = require("../services/clinical/medicationSafety");
const checkMedications = async (req, res) => {
  try {
    const { patientMrn, medications } = req.body;
    if (!patientMrn || !Array.isArray(medications)) return res.status(400).json({ success: false, message: "patientMrn and medications[] required" });
    const result = await runMedicationSafetyCheck(patientMrn, medications);
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
module.exports = { checkMedications };
