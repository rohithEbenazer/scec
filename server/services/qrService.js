const QRCode = require("qrcode");

const generatePatientQR = async (mrn, patientName) => {
  const qrData = JSON.stringify({ mrn, name: patientName, system: "SCEC", generated: new Date().toISOString() });
  const qrBase64 = await QRCode.toDataURL(qrData, { width: 300, margin: 2, color: { dark: "#0f172a", light: "#ffffff" } });
  return qrBase64;
};

const generateSampleQR = async (sampleId, accessionNumber, patientMrn) => {
  const qrData = JSON.stringify({ sampleId, accessionNumber, patientMrn, system: "SCEC-LIS" });
  const qrBase64 = await QRCode.toDataURL(qrData, { width: 200, margin: 1 });
  return qrBase64;
};

module.exports = { generatePatientQR, generateSampleQR };
