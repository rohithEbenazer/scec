const { generatePatientQR, generateSampleQR } = require("../services/qrService");
const Patient = require("../models/Patient");

const getPatientQR = async (req, res) => {
  try {
    const patient = await Patient.findOne({ mrn: req.params.mrn }).lean();
    const name = patient ? `${patient.firstName} ${patient.lastName}` : req.params.mrn;
    const qr = await generatePatientQR(req.params.mrn, name);
    res.json({ success: true, data: { mrn: req.params.mrn, patientName: name, qrBase64: qr } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getSampleQR = async (req, res) => {
  try {
    const { sampleId, accessionNumber, patientMrn } = req.query;
    const qr = await generateSampleQR(sampleId, accessionNumber, patientMrn);
    res.json({ success: true, data: { sampleId, accessionNumber, qrBase64: qr } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getPatientQR, getSampleQR };
