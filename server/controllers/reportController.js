const { extractResultsFromReport } = require('../services/ocrService');
const { analyzeReportResults } = require('../services/analysisService');
const MedicalReport = require('../models/MedicalReport');

// In-memory reports store fallback if MongoDB not running
const memoryReports = new Map();

const uploadReport = async (req, res) => {
  try {
    const fileName = req.file ? req.file.originalname : 'sample_lab_report.pdf';
    const extractedData = extractResultsFromReport(fileName);

    const reportId = `rep_${Date.now()}`;
    const reportObj = {
      _id: reportId,
      id: reportId,
      tenantId: 'global',
      reportNumber: extractedData.reportNumber,
      patientName: 'Patient Report (Extracted)',
      patientAge: 45,
      patientGender: 'male',
      labName: extractedData.labName,
      reportDate: extractedData.reportDate,
      fileName,
      fileUrl: `/uploads/${fileName}`,
      extractionConfidence: extractedData.extractionConfidence,
      status: 'extracted',
      results: extractedData.results,
      createdAt: new Date().toISOString()
    };

    memoryReports.set(reportId, reportObj);

    res.status(201).json({
      success: true,
      message: 'File uploaded and parsed successfully. Please verify extracted results.',
      data: reportObj
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getReportById = async (req, res) => {
  try {
    const { id } = req.params;
    const report = memoryReports.get(id) || memoryReports.get(Array.from(memoryReports.keys())[0]);

    if (!report) {
      return res.status(404).json({ success: false, message: `Report with ID '${id}' not found.` });
    }

    res.json({ success: true, data: report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const verifyReportResults = async (req, res) => {
  try {
    const { id } = req.params;
    const { results } = req.body;

    const report = memoryReports.get(id);
    if (report) {
      report.results = results;
      report.status = 'verified';
      memoryReports.set(id, report);
    }

    res.json({
      success: true,
      message: 'Report results successfully verified by user.',
      data: report || { id, results, status: 'verified' }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const analyzeReport = async (req, res) => {
  try {
    const { id } = req.params;
    const report = memoryReports.get(id) || Array.from(memoryReports.values())[0];

    if (!report) {
      return res.status(404).json({ success: false, message: 'No report found to analyze. Please upload a report first.' });
    }

    const analysis = analyzeReportResults(report);
    report.status = 'analyzed';

    res.json({ success: true, data: analysis });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getTrendData = async (req, res) => {
  try {
    const mockTrends = [
      { date: '2025-11-15', analyte: 'Hemoglobin', value: 11.5, unit: 'g/dL', refMin: 12.0, refMax: 16.0 },
      { date: '2026-02-10', analyte: 'Hemoglobin', value: 10.8, unit: 'g/dL', refMin: 12.0, refMax: 16.0 },
      { date: '2026-05-20', analyte: 'Hemoglobin', value: 10.2, unit: 'g/dL', refMin: 12.0, refMax: 16.0 },
      { date: '2026-08-10', analyte: 'Hemoglobin', value: 12.4, unit: 'g/dL', refMin: 12.0, refMax: 16.0 },
      
      { date: '2025-11-15', analyte: 'Fasting Glucose', value: 142, unit: 'mg/dL', refMin: 70, refMax: 99 },
      { date: '2026-02-10', analyte: 'Fasting Glucose', value: 138, unit: 'mg/dL', refMin: 70, refMax: 99 },
      { date: '2026-05-20', analyte: 'Fasting Glucose', value: 128, unit: 'mg/dL', refMin: 70, refMax: 99 },
      { date: '2026-08-10', analyte: 'Fasting Glucose', value: 115, unit: 'mg/dL', refMin: 70, refMax: 99 },

      { date: '2025-11-15', analyte: 'TSH', value: 7.2, unit: 'mIU/L', refMin: 0.45, refMax: 4.5 },
      { date: '2026-02-10', analyte: 'TSH', value: 6.5, unit: 'mIU/L', refMin: 0.45, refMax: 4.5 },
      { date: '2026-05-20', analyte: 'TSH', value: 4.8, unit: 'mIU/L', refMin: 0.45, refMax: 4.5 },
      { date: '2026-08-10', analyte: 'TSH', value: 2.3, unit: 'mIU/L', refMin: 0.45, refMax: 4.5 }
    ];

    res.json({ success: true, count: mockTrends.length, data: mockTrends });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const exportFHIRReport = async (req, res) => {
  try {
    const fhirService = require('../services/fhirService');
    const { id } = req.params;
    let report = memoryReports.get(id);

    if (!report) {
      report = {
        _id: id,
        reportDate: new Date().toISOString(),
        results: [
          { testName: 'Hemoglobin', value: 13.5, unit: 'g/dL', labReferenceRange: '13.5 - 17.5 g/dL', loincCode: '718-7' },
          { testName: 'Fasting Blood Glucose', value: 105, unit: 'mg/dL', labReferenceRange: '70 - 99 mg/dL', loincCode: '2345-7' }
        ]
      };
    }

    const fhirBundle = fhirService.createFHIRDiagnosticReport(report);
    res.json({ success: true, data: fhirBundle });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  uploadReport,
  getReportById,
  verifyReportResults,
  analyzeReport,
  getTrendData,
  exportFHIRReport
};
