const Patient = require("../models/Patient");
const MedicalReport = require("../models/MedicalReport");
const EMREncounter = require("../models/EMREncounter");
const { toFhirPatient, toFhirObservation, toFhirDiagnosticReport, toFhirEncounter } = require("../services/fhirService");

const getFhirPatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({ mrn: req.params.mrn }).lean();
    if (!patient) return res.status(404).json({ resourceType: "OperationOutcome", issue: [{ severity: "error", code: "not-found", diagnostics: "Patient not found" }] });
    res.setHeader("Content-Type", "application/fhir+json");
    res.json(toFhirPatient(patient));
  } catch (err) { res.status(500).json({ resourceType: "OperationOutcome", issue: [{ severity: "error", diagnostics: err.message }] }); }
};

const getFhirObservations = async (req, res) => {
  try {
    const reports = await MedicalReport.find({ patientMrn: req.params.mrn }).lean();
    const observations = [];
    for (const r of reports) {
      for (const result of (r.extractedResults || [])) {
        observations.push(toFhirObservation(result, r.patientMrn, r.reportDate));
      }
    }
    res.setHeader("Content-Type", "application/fhir+json");
    res.json({ resourceType: "Bundle", type: "searchset", total: observations.length, entry: observations.map(o => ({ resource: o })) });
  } catch (err) { res.status(500).json({ resourceType: "OperationOutcome", issue: [{ severity: "error", diagnostics: err.message }] }); }
};

const getFhirDiagnosticReports = async (req, res) => {
  try {
    const reports = await MedicalReport.find({ patientMrn: req.params.mrn }).lean();
    const fhirReports = reports.map(r => {
      const obs = (r.extractedResults || []).map(result => toFhirObservation(result, r.patientMrn, r.reportDate));
      return toFhirDiagnosticReport(r, obs);
    });
    res.setHeader("Content-Type", "application/fhir+json");
    res.json({ resourceType: "Bundle", type: "searchset", total: fhirReports.length, entry: fhirReports.map(r => ({ resource: r })) });
  } catch (err) { res.status(500).json({ resourceType: "OperationOutcome", issue: [{ severity: "error", diagnostics: err.message }] }); }
};

const getFhirEncounters = async (req, res) => {
  try {
    const encounters = await EMREncounter.find({ patientMrn: req.params.mrn }).lean();
    const fhirEncs = encounters.map(toFhirEncounter);
    res.setHeader("Content-Type", "application/fhir+json");
    res.json({ resourceType: "Bundle", type: "searchset", total: fhirEncs.length, entry: fhirEncs.map(e => ({ resource: e })) });
  } catch (err) { res.status(500).json({ resourceType: "OperationOutcome", issue: [{ severity: "error", diagnostics: err.message }] }); }
};

module.exports = { getFhirPatient, getFhirObservations, getFhirDiagnosticReports, getFhirEncounters };
