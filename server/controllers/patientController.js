const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const EMREncounter = require("../models/EMREncounter");
const MedicalReport = require("../models/MedicalReport");

const getTimeline = async (req, res) => {
  try {
    const { mrn } = req.params;
    const patient = await Patient.findOne({ mrn }).lean();
    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });

    const [appointments, encounters, reports] = await Promise.all([
      Appointment.find({ patientMrn: mrn }).lean(),
      EMREncounter.find({ patientMrn: mrn }).lean(),
      MedicalReport.find({ patientMrn: mrn }).lean()
    ]);

    const events = [
      ...appointments.map((a) => ({ type: "APPOINTMENT", date: a.appointmentDate, title: `Appointment - ${a.department}`, subtitle: `Dr. ${a.doctorName} | Token #${a.tokenNumber}`, status: a.status, id: a._id })),
      ...encounters.map((e) => ({ type: "ENCOUNTER", date: e.encounterDate, title: `Consultation - ${e.department}`, subtitle: `Dr. ${e.doctorName} | ${e.chiefComplaint}`, diagnosis: e.assessmentDiagnosis, id: e._id })),
      ...reports.map((r) => ({ type: "LAB_REPORT", date: r.reportDate || new Date(r.createdAt).toISOString().split("T")[0], title: r.reportTitle || "Lab Report", subtitle: `${(r.extractedResults || []).length} results`, status: r.verificationStatus, id: r._id }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({ success: true, data: { patient, events, counts: { appointments: appointments.length, encounters: encounters.length, reports: reports.length } } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const listPatients = async (req, res) => {
  try {
    const { search, limit = 20 } = req.query;
    const query = search ? { $or: [{ firstName: { $regex: search, $options: "i" } }, { lastName: { $regex: search, $options: "i" } }, { mrn: { $regex: search, $options: "i" } }] } : {};
    const patients = await Patient.find(query).limit(Number(limit)).lean();
    res.json({ success: true, data: patients, count: patients.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getTimeline, listPatients };
