const { runCDSCheck } = require("../services/clinical/cdsEngine");
const runCheck = async (req, res) => {
  try {
    const { patientMrn, medications, checkTrends } = req.body;
    if (!patientMrn) return res.status(400).json({ success: false, message: "patientMrn required" });
    const result = await runCDSCheck(patientMrn, { medications, checkTrends });
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
module.exports = { runCheck };
