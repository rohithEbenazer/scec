/**
 * Medication Safety Service
 * RULE: Deterministic rule checking. AI does NOT determine drug safety.
 * NOTE: For production use a validated/licensed drug interaction database.
 * This uses a curated static list for demonstration purposes.
 */
const path = require("path");
const Patient = require("../../models/Patient");

let INTERACTIONS = null;
const loadInteractions = () => {
  if (!INTERACTIONS) {
    try { INTERACTIONS = require(path.join(__dirname, "../../data/drugInteractions.json")); }
    catch { INTERACTIONS = []; }
  }
  return INTERACTIONS;
};

const checkInteractions = (medications) => {
  const db = loadInteractions();
  const alerts = [];
  const meds = medications.map(m => m.toLowerCase().trim());
  for (let i = 0; i < meds.length; i++) {
    for (let j = i + 1; j < meds.length; j++) {
      for (const pair of db) {
        const d1 = pair.drug1.toLowerCase(); const d2 = pair.drug2.toLowerCase();
        if ((meds[i].includes(d1) || d1.includes(meds[i])) && (meds[j].includes(d2) || d2.includes(meds[j])) ||
            (meds[i].includes(d2) || d2.includes(meds[i])) && (meds[j].includes(d1) || d1.includes(meds[j]))) {
          alerts.push({ type: "DRUG_INTERACTION", severity: pair.severity, drug1: pair.drug1, drug2: pair.drug2, effect: pair.effect, requiresDoctorReview: true });
        }
      }
    }
  }
  return alerts;
};

const checkPatientAllergies = async (patientMrn, medications) => {
  const patient = await Patient.findOne({ mrn: patientMrn }).lean();
  if (!patient) return [];
  const alerts = [];
  for (const med of medications) {
    for (const allergy of (patient.allergies || [])) {
      if (med.toLowerCase().includes(allergy.toLowerCase()) || allergy.toLowerCase().includes(med.toLowerCase())) {
        alerts.push({ type: "ALLERGY_ALERT", severity: "CRITICAL", medication: med, allergy, message: `ALLERGY: Patient has documented allergy to "${allergy}". Medication "${med}" is potentially contraindicated.`, requiresDoctorReview: true });
      }
    }
  }
  return alerts;
};

const runMedicationSafetyCheck = async (patientMrn, medications) => {
  if (!medications?.length) return { safe: true, alerts: [], totalAlerts: 0 };
  const [interactionAlerts, allergyAlerts] = await Promise.all([
    Promise.resolve(checkInteractions(medications)),
    checkPatientAllergies(patientMrn, medications)
  ]);
  const allAlerts = [...allergyAlerts, ...interactionAlerts];
  const critical = allAlerts.filter(a => a.severity === "CRITICAL" || a.type === "ALLERGY_ALERT");
  return {
    patientMrn, medications, totalAlerts: allAlerts.length,
    criticalCount: critical.length, highCount: allAlerts.filter(a=>a.severity==="HIGH").length,
    safe: critical.length === 0 && allAlerts.length === 0,
    alerts: allAlerts,
    checkedAt: new Date().toISOString(),
    disclaimer: "IMPORTANT: This check uses a demo drug interaction dataset. For clinical use, integrate a validated drug interaction database (OpenFDA, RxNorm, etc.). Always confirm with a clinical pharmacist."
  };
};

module.exports = { runMedicationSafetyCheck, checkInteractions, checkPatientAllergies };
