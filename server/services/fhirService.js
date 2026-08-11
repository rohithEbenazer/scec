/**
 * FHIR R4 Export Service
 * Converts SCEC data to FHIR R4 compliant JSON resources.
 * Supports: Patient, Observation, DiagnosticReport, Encounter, Appointment
 */

const toFhirPatient = (patient) => ({
  resourceType: "Patient",
  id: patient.mrn,
  identifier: [{ system: "urn:scec:mrn", value: patient.mrn }],
  name: [{ use: "official", family: patient.lastName, given: [patient.firstName] }],
  gender: patient.gender?.toLowerCase(),
  birthDate: patient.dateOfBirth ? new Date(patient.dateOfBirth).toISOString().split("T")[0] : undefined,
  telecom: patient.phone ? [{ system: "phone", value: patient.phone }] : [],
  address: patient.address ? [{ text: patient.address }] : [],
  extension: (patient.chronicConditions || []).map(c => ({ url: "http://scec.dev/fhir/extension/chronicCondition", valueString: c })),
  meta: { profile: ["http://hl7.org/fhir/StructureDefinition/Patient"], lastUpdated: new Date().toISOString() }
});

const toFhirObservation = (result, patientMrn, reportDate) => ({
  resourceType: "Observation",
  id: `obs-${patientMrn}-${result.testName?.replace(/\s+/g, "-").toLowerCase()}-${Date.now()}`,
  status: "final",
  category: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/observation-category", code: "laboratory", display: "Laboratory" }] }],
  code: { text: result.testName, coding: result.loincCode ? [{ system: "http://loinc.org", code: result.loincCode }] : [] },
  subject: { reference: `Patient/${patientMrn}` },
  effectiveDateTime: reportDate,
  valueQuantity: !isNaN(parseFloat(result.value)) ? { value: parseFloat(result.value), unit: result.unit, system: "http://unitsofmeasure.org" } : undefined,
  valueString: isNaN(parseFloat(result.value)) ? result.value : undefined,
  referenceRange: result.referenceRange ? [{ text: result.referenceRange }] : [],
  interpretation: result.flag ? [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", code: result.flag }] }] : [],
  meta: { profile: ["http://hl7.org/fhir/StructureDefinition/Observation"] }
});

const toFhirDiagnosticReport = (report, observations) => ({
  resourceType: "DiagnosticReport",
  id: `dr-${report._id}`,
  status: report.verificationStatus === "VERIFIED" ? "final" : "preliminary",
  category: [{ coding: [{ system: "http://terminology.hl7.org/CodeSystem/v2-0074", code: "LAB", display: "Laboratory" }] }],
  code: { text: report.reportTitle || "Laboratory Report" },
  subject: { reference: `Patient/${report.patientMrn}` },
  effectiveDateTime: report.reportDate,
  issued: report.createdAt,
  result: observations.map(o => ({ reference: `Observation/${o.id}` })),
  meta: { profile: ["http://hl7.org/fhir/StructureDefinition/DiagnosticReport"], lastUpdated: new Date().toISOString() }
});

const toFhirEncounter = (encounter) => ({
  resourceType: "Encounter",
  id: `enc-${encounter._id}`,
  status: "finished",
  class: { system: "http://terminology.hl7.org/CodeSystem/v3-ActCode", code: "AMB", display: "Ambulatory" },
  type: [{ text: encounter.department }],
  subject: { reference: `Patient/${encounter.patientMrn}` },
  participant: [{ individual: { display: encounter.doctorName } }],
  period: { start: encounter.encounterDate },
  reasonCode: [{ text: encounter.chiefComplaint }],
  diagnosis: encounter.assessmentDiagnosis ? [{ condition: { display: encounter.assessmentDiagnosis } }] : [],
  meta: { profile: ["http://hl7.org/fhir/StructureDefinition/Encounter"] }
});

module.exports = { toFhirPatient, toFhirObservation, toFhirDiagnosticReport, toFhirEncounter };
