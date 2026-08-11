const express = require("express");
const router = express.Router();
const { getFhirPatient, getFhirObservations, getFhirDiagnosticReports, getFhirEncounters } = require("../controllers/fhirController");
router.get("/Patient/:mrn", getFhirPatient);
router.get("/Observation/:mrn", getFhirObservations);
router.get("/DiagnosticReport/:mrn", getFhirDiagnosticReports);
router.get("/Encounter/:mrn", getFhirEncounters);
module.exports = router;
