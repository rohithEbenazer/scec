const { askCopilot, summarizePatient, compareLabResults } = require("../services/ai/copilotService");

const ask = async (req, res) => {
  try {
    const { patientMrn, query } = req.body;
    if (!patientMrn || !query) return res.status(400).json({ success: false, message: "patientMrn and query are required." });
    const result = await askCopilot(patientMrn, query);
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const summarize = async (req, res) => {
  try {
    const result = await summarizePatient(req.params.mrn);
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const compare = async (req, res) => {
  try {
    const result = await compareLabResults(req.params.mrn);
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { ask, summarize, compare };
