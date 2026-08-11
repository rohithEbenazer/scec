const { MASTER_TESTS } = require('../data/masterTests');

// Extraction pipeline matching raw text strings to master tests & parsing lab reference ranges
const extractResultsFromReport = (fileName, rawText = '') => {
  // Sample extracted items simulating OCR table parsing
  const mockExtractions = [
    {
      id: 'res-1',
      rawTestName: 'Hemoglobin (Hb)',
      canonicalTestName: 'Hemoglobin',
      matchedTestSlug: 'complete-blood-count',
      numericValue: 10.2,
      unit: 'g/dL',
      labReferenceRangeRaw: '12.0 - 16.0 g/dL',
      labReferenceMin: 12.0,
      labReferenceMax: 16.0,
      flag: 'low',
      extractionConfidence: 0.98,
      isVerified: true
    },
    {
      id: 'res-2',
      rawTestName: 'Fasting Blood Sugar (FBS)',
      canonicalTestName: 'Fasting Blood Glucose',
      matchedTestSlug: 'fasting-blood-glucose',
      numericValue: 135,
      unit: 'mg/dL',
      labReferenceRangeRaw: '70 - 99 mg/dL',
      labReferenceMin: 70,
      labReferenceMax: 99,
      flag: 'high',
      extractionConfidence: 0.95,
      isVerified: true
    },
    {
      id: 'res-3',
      rawTestName: 'TSH (Thyroid Stimulating Hormone)',
      canonicalTestName: 'Thyroid Stimulating Hormone',
      matchedTestSlug: 'thyroid-stimulating-hormone-tsh',
      numericValue: 6.8,
      unit: 'mIU/L',
      labReferenceRangeRaw: '0.45 - 4.5 mIU/L',
      labReferenceMin: 0.45,
      labReferenceMax: 4.5,
      flag: 'high',
      extractionConfidence: 0.94,
      isVerified: true
    },
    {
      id: 'res-4',
      rawTestName: 'Serum Creatinine',
      canonicalTestName: 'Serum Creatinine',
      matchedTestSlug: 'serum-creatinine',
      numericValue: 0.95,
      unit: 'mg/dL',
      labReferenceRangeRaw: '0.6 - 1.2 mg/dL',
      labReferenceMin: 0.6,
      labReferenceMax: 1.2,
      flag: 'normal',
      extractionConfidence: 0.99,
      isVerified: true
    },
    {
      id: 'res-5',
      rawTestName: 'Total Cholesterol',
      canonicalTestName: 'Total Serum Cholesterol',
      matchedTestSlug: 'total-cholesterol',
      numericValue: 245,
      unit: 'mg/dL',
      labReferenceRangeRaw: '< 200 mg/dL',
      labReferenceMin: 0,
      labReferenceMax: 200,
      flag: 'high',
      extractionConfidence: 0.92,
      isVerified: true
    },
    {
      id: 'res-6',
      rawTestName: 'ALT (SGPT)',
      canonicalTestName: 'Alanine Aminotransferase',
      matchedTestSlug: 'alanine-aminotransferase',
      numericValue: 88,
      unit: 'U/L',
      labReferenceRangeRaw: '7 - 56 U/L',
      labReferenceMin: 7,
      labReferenceMax: 56,
      flag: 'high',
      extractionConfidence: 0.96,
      isVerified: true
    }
  ];

  return {
    reportNumber: `REP-${Math.floor(100000 + Math.random() * 900000)}`,
    labName: 'Central Diagnostic Reference Laboratory',
    reportDate: new Date().toISOString().split('T')[0],
    extractionConfidence: 0.96,
    results: mockExtractions
  };
};

module.exports = { extractResultsFromReport };
