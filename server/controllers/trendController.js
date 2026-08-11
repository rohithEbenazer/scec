const { getTestTrend, getAllTrendsForPatient } = require("../services/clinical/labTrendService");

const getPatientTestTrend = async (req, res) => {
  try {
    const { mrn, testName } = req.params;
    const trend = await getTestTrend(mrn, decodeURIComponent(testName));
    if (!trend) return res.json({ success: true, data: null, message: "No historical data found for this test." });
    res.json({ success: true, data: trend });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getAllPatientTrends = async (req, res) => {
  try {
    const { mrn } = req.params;
    const trends = await getAllTrendsForPatient(mrn);
    res.json({ success: true, data: trends, count: trends.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getPatientTestTrend, getAllPatientTrends };
