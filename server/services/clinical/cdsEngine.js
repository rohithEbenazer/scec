/**
 * Clinical Decision Support Engine
 * RULE: Rule-based only. AI never triggers alerts. Humans always review.
 */
const Patient = require("../../models/Patient");
const MedicalReport = require("../../models/MedicalReport");
const EMREncounter = require("../../models/EMREncounter");

const ABNORMAL_TREND_THRESHOLD = 0.20; // 20% change triggers alert

const checkAllergies = async (patientMrn, medications) => {
  const patient = await Patient.findOne({ mrn: patientMrn }).lean();
  if (!patient || !medications?.length) return [];
  const alerts = [];
  for (const med of medications) {
    for (const allergy of (patient.allergies || [])) {
      if (med.toLowerCase().includes(allergy.toLowerCase()) || allergy.toLowerCase().includes(med.toLowerCase())) {
        alerts.push({ type: "ALLERGY_WARNING", severity: "CRITICAL", message: `Patient is allergic to "${allergy}". Medication "${med}" may be contraindicated.`, requiresDoctorReview: true });
      }
    }
  }
  return alerts;
};

const checkDuplicateMedications = (medications) => {
  const seen = {}; const alerts = [];
  for (const med of medications) {
    const key = med.toLowerCase().trim();
    if (seen[key]) alerts.push({ type: "DUPLICATE_MEDICATION", severity: "HIGH", message: `Duplicate medication detected: "${med}". Verify intentional.`, requiresDoctorReview: true });
    seen[key] = true;
  }
  return alerts;
};

const checkAbnormalTrends = async (patientMrn) => {
  const alerts = [];
  const reports = await MedicalReport.find({ patientMrn }).sort({ createdAt: -1 }).limit(10).lean();
  const testMap = {};
  for (const r of reports) {
    for (const result of (r.extractedResults || [])) {
      const name = result.testName?.toLowerCase().trim();
      if (!name || isNaN(parseFloat(result.value))) continue;
      if (!testMap[name]) testMap[name] = [];
      testMap[name].push({ value: parseFloat(result.value), date: r.reportDate || r.createdAt, flag: result.flag });
    }
  }
  for (const [testName, points] of Object.entries(testMap)) {
    if (points.length < 2) continue;
    const latest = points[0].value; const prev = points[1].value;
    const pctChange = Math.abs((latest - prev) / prev);
    if (pctChange >= ABNORMAL_TREND_THRESHOLD) {
      const dir = latest > prev ? "increased" : "decreased";
      alerts.push({ type: "ABNORMAL_TREND", severity: pctChange >= 0.5 ? "HIGH" : "MEDIUM", message: `${testName.toUpperCase()} has ${dir} by ${(pctChange * 100).toFixed(0)}% since last result (${prev} → ${latest}). Clinical review recommended.`, requiresDoctorReview: true });
    }
    if (points[0].flag === "CRITICAL" || points[0].flag === "CRITICAL_HIGH" || points[0].flag === "CRITICAL_LOW") {
      alerts.push({ type: "CRITICAL_VALUE", severity: "CRITICAL", message: `${testName.toUpperCase()} latest value flagged as CRITICAL (${points[0].value}). Immediate clinical review required.`, requiresDoctorReview: true });
    }
  }
  return alerts;
};

const runCDSCheck = async (patientMrn, context = {}) => {
  const { medications = [], checkTrends = true } = context;
  const allAlerts = [];
  const [allergyAlerts, duplicateAlerts, trendAlerts] = await Promise.all([
    checkAllergies(patientMrn, medications),
    Promise.resolve(checkDuplicateMedications(medications)),
    checkTrends ? checkAbnormalTrends(patientMrn) : Promise.resolve([])
  ]);
  allAlerts.push(...allergyAlerts, ...duplicateAlerts, ...trendAlerts);
  const critical = allAlerts.filter(a => a.severity === "CRITICAL");
  const high = allAlerts.filter(a => a.severity === "HIGH");
  const medium = allAlerts.filter(a => a.severity === "MEDIUM");
  return { patientMrn, totalAlerts: allAlerts.length, critical: critical.length, high: high.length, medium: medium.length, alerts: allAlerts, checkedAt: new Date().toISOString(), disclaimer: "CDS alerts are clinical decision support only. All alerts require doctor review before action." };
};

module.exports = { runCDSCheck, checkAllergies, checkAbnormalTrends };
