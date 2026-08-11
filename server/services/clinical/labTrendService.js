/**
 * Lab Trend Analysis Service
 * RULE: Deterministic calculation only. AI does NOT calculate numbers.
 */
const MedicalReport = require("../../models/MedicalReport");

const getTestTrend = async (patientMrn, testName) => {
  const reports = await MedicalReport.find({
    patientMrn,
    "extractedResults.testName": { $regex: new RegExp(testName, "i") }
  }).sort({ createdAt: 1 }).lean();

  const dataPoints = [];
  for (const report of reports) {
    const results = (report.extractedResults || []).filter((r) =>
      r.testName && r.testName.toLowerCase().includes(testName.toLowerCase())
    );
    for (const r of results) {
      const numVal = parseFloat(r.value);
      if (!isNaN(numVal)) {
        dataPoints.push({
          date: report.reportDate || (report.createdAt ? new Date(report.createdAt).toISOString().split("T")[0] : "Unknown"),
          value: numVal,
          unit: r.unit || "",
          referenceRange: r.referenceRange || "",
          flag: r.flag || "NORMAL",
          reportId: report._id
        });
      }
    }
  }

  if (dataPoints.length === 0) return null;

  const values = dataPoints.map((d) => d.value);
  const latest = dataPoints[dataPoints.length - 1];
  const previous = dataPoints.length >= 2 ? dataPoints[dataPoints.length - 2] : null;
  const percentChange = previous ? (((latest.value - previous.value) / previous.value) * 100).toFixed(1) : null;
  const trendDirection = !previous ? "STABLE" : latest.value > previous.value * 1.05 ? "RISING" : latest.value < previous.value * 0.95 ? "FALLING" : "STABLE";
  const isCritical = latest.flag === "CRITICAL" || latest.flag === "CRITICAL_HIGH" || latest.flag === "CRITICAL_LOW";

  return {
    testName,
    patientMrn,
    dataPoints,
    summary: {
      count: dataPoints.length,
      min: Math.min(...values),
      max: Math.max(...values),
      latest: latest.value,
      latestUnit: latest.unit,
      latestDate: latest.date,
      latestFlag: latest.flag,
      previous: previous ? previous.value : null,
      previousDate: previous ? previous.date : null,
      percentChange: percentChange ? Number(percentChange) : null,
      trendDirection,
      isCritical,
      referenceRange: latest.referenceRange
    }
  };
};

const getAllTrendsForPatient = async (patientMrn) => {
  const reports = await MedicalReport.find({ patientMrn }).lean();
  const testNameSet = new Set();
  for (const report of reports) {
    for (const r of report.extractedResults || []) {
      if (r.testName && !isNaN(parseFloat(r.value))) {
        testNameSet.add(r.testName.trim());
      }
    }
  }
  const trends = [];
  for (const name of testNameSet) {
    const trend = await getTestTrend(patientMrn, name);
    if (trend) trends.push(trend);
  }
  return trends;
};

module.exports = { getTestTrend, getAllTrendsForPatient };
