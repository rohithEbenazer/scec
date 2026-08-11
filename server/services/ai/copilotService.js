/**
 * Doctor AI Copilot Service
 * Fetches patient data from DB, builds grounded context, calls Gemini.
 * RULE: AI summarises only. requiresDoctorApproval = true always.
 */
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Patient = require("../../models/Patient");
const EMREncounter = require("../../models/EMREncounter");
const MedicalReport = require("../../models/MedicalReport");

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";

const buildPatientContext = async (patientMrn) => {
  const patient = await Patient.findOne({ mrn: patientMrn }).lean();
  if (!patient) throw new Error(`Patient ${patientMrn} not found`);

  const encounters = await EMREncounter.find({ patientMrn }).sort({ createdAt: -1 }).limit(5).lean();
  const reports = await MedicalReport.find({ patientMrn }).sort({ createdAt: -1 }).limit(5).lean();

  const age = patient.dateOfBirth
    ? Math.floor((Date.now() - new Date(patient.dateOfBirth)) / 31557600000)
    : "Unknown";

  let ctx = `PATIENT RECORD\nMRN: ${patientMrn}\nName: ${patient.firstName} ${patient.lastName}\nAge: ${age} | Gender: ${patient.gender} | Blood Group: ${patient.bloodGroup}\nChief Allergies: ${(patient.allergies || []).join(", ") || "None"}\nChronic Conditions: ${(patient.chronicConditions || []).join(", ") || "None"}\n\n`;

  if (encounters.length > 0) {
    ctx += "RECENT ENCOUNTERS (last 5):\n";
    encounters.forEach((e) => {
      ctx += `- ${e.encounterDate} | ${e.department} | Dr.${e.doctorName}\n  Complaint: ${e.chiefComplaint}\n  Assessment: ${e.assessmentDiagnosis}\n`;
    });
    ctx += "\n";
  }

  if (reports.length > 0) {
    ctx += "RECENT LAB REPORTS (last 5):\n";
    reports.forEach((r) => {
      const results = (r.extractedResults || []).slice(0, 5).map((x) => `${x.testName}: ${x.value} ${x.unit} (${x.flag || "NORMAL"})`).join(", ");
      ctx += `- ${r.reportDate || "Unknown date"}: ${results || "No results extracted"}\n`;
    });
  }

  return { patient, ctx };
};

const askCopilot = async (patientMrn, query) => {
  const { patient, ctx } = await buildPatientContext(patientMrn);

  const systemPrompt = `You are the Doctor AI Copilot for SCEC Hospital Platform.
You have access to the patient record below. Answer the doctor's question based ONLY on the provided record.

STRICT RULES:
- Do NOT diagnose. Do NOT prescribe. Do NOT independently make clinical decisions.
- Use indirect phrasing: "The record shows...", "The lab results indicate..."
- Flag EVERY claim with which data point supports it (citation in brackets).
- Always end with: "⚠️ Doctor review and approval required before any clinical action."
- If the record has insufficient data, say so clearly.

${ctx}

Doctor's Question: "${query}"`;

  if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
    return {
      answer: `**AI Copilot (Local Mode)**\n\nBased on the patient record for ${patient.firstName} ${patient.lastName} (${patientMrn}):\n\n${ctx}\n\n*Configure GEMINI_API_KEY in server/.env for full AI responses.*\n\n⚠️ Doctor review and approval required before any clinical action.`,
      evidence: [],
      requiresDoctorApproval: true,
      aiEngine: "Local Mode"
    };
  }

  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
  const result = await model.generateContent(systemPrompt);
  const answer = result.response.text();

  return {
    answer,
    evidence: [{ source: "Patient EMR Record", mrn: patientMrn }],
    requiresDoctorApproval: true,
    aiEngine: `Google Gemini (${GEMINI_MODEL})`
  };
};

const summarizePatient = async (patientMrn) => {
  return askCopilot(patientMrn, "Provide a concise clinical summary of this patient including key conditions, recent lab trends, active medications, and any urgent concerns.");
};

const compareLabResults = async (patientMrn) => {
  return askCopilot(patientMrn, "Compare the most recent lab results with the previous results. Highlight which values improved, worsened, or remained stable. Note any values outside reference ranges.");
};

module.exports = { askCopilot, summarizePatient, compareLabResults };
