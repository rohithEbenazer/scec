const SecurityAnomaly = require("../models/SecurityAnomaly");
const getAnomalies = async (req, res) => {
  try {
    const { resolved, severity } = req.query;
    const query = {};
    if (resolved !== undefined) query.resolved = resolved === "true";
    if (severity) query.severity = severity;
    const anomalies = await SecurityAnomaly.find(query).sort({ detectedAt: -1 }).limit(100).lean();
    res.json({ success: true, data: anomalies, count: anomalies.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const resolveAnomaly = async (req, res) => {
  try {
    const anomaly = await SecurityAnomaly.findByIdAndUpdate(req.params.id, { resolved: true, resolvedBy: req.body.resolvedBy, resolvedAt: new Date() }, { new: true });
    res.json({ success: true, data: anomaly });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
module.exports = { getAnomalies, resolveAnomaly };
