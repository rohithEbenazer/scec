/**
 * Smart Document Intelligence Service
 * Classifies medical documents and extracts structured entities from OCR text.
 * Uses pattern matching — no AI required for classification.
 */

const DOCUMENT_CLASSIFIERS = [
  { type: "CBC", label: "Complete Blood Count", patterns: [/hemoglobin/i, /haemoglobin/i, /hb\b/i, /rbc count/i, /wbc count/i, /platelet/i, /hematocrit/i, /\bcbc\b/i] },
  { type: "LFT", label: "Liver Function Test", patterns: [/sgot/i, /sgpt/i, /\balt\b/i, /\bast\b/i, /bilirubin/i, /alkaline phosphatase/i, /\balp\b/i, /albumin/i, /\blft\b/i] },
  { type: "KFT", label: "Kidney Function Test", patterns: [/creatinine/i, /blood urea/i, /\bbun\b/i, /uric acid/i, /egfr/i, /\bkft\b/i, /renal function/i] },
  { type: "LIPID", label: "Lipid Profile", patterns: [/cholesterol/i, /triglyceride/i, /hdl/i, /ldl/i, /vldl/i, /lipid profile/i] },
  { type: "THYROID", label: "Thyroid Function Test", patterns: [/\btsh\b/i, /free t3/i, /free t4/i, /thyroxine/i, /thyroid/i, /anti-tpo/i] },
  { type: "DIABETES", label: "Diabetes Panel", patterns: [/hba1c/i, /glycated hemoglobin/i, /fasting blood glucose/i, /\bfbs\b/i, /ppbs/i, /insulin/i, /c-peptide/i] },
  { type: "URINE", label: "Urine Analysis", patterns: [/urinalysis/i, /urine routine/i, /urine r\/m/i, /specific gravity/i, /urine microscopy/i] },
  { type: "CARDIAC", label: "Cardiac Panel", patterns: [/troponin/i, /creatine kinase/i, /\bck-mb\b/i, /bnp/i, /nt-probnp/i, /cardiac/i] },
  { type: "COAGULATION", label: "Coagulation Profile", patterns: [/\bpt\b.*\binr\b/i, /prothrombin/i, /aptt/i, /activated partial/i, /coagulation/i] },
  { type: "PRESCRIPTION", label: "Prescription", patterns: [/rx\b/i, /prescribed by/i, /tablet/i, /capsule/i, /mg\b.*(once|twice|thrice|daily)/i, /sig:/i] },
  { type: "DISCHARGE_SUMMARY", label: "Discharge Summary", patterns: [/discharge summary/i, /discharged on/i, /date of admission/i, /date of discharge/i] },
  { type: "RADIOLOGY", label: "Radiology Report", patterns: [/x-ray/i, /mri\b/i, /ct scan/i, /ultrasound/i, /impression:/i, /findings:/i, /radiolog/i] }
];

const classifyDocument = (ocrText) => {
  if (!ocrText) return { type: "UNKNOWN", label: "Unknown Document", confidence: 0 };
  const scores = DOCUMENT_CLASSIFIERS.map(cls => {
    const matches = cls.patterns.filter(p => p.test(ocrText)).length;
    return { ...cls, matches, confidence: Math.min(100, Math.round((matches / cls.patterns.length) * 100)) };
  }).sort((a, b) => b.matches - a.matches);
  const best = scores[0];
  if (best.matches === 0) return { type: "LAB_REPORT", label: "Lab Report", confidence: 30 };
  return { type: best.type, label: best.label, confidence: best.confidence, alternates: scores.slice(1, 3).filter(s => s.matches > 0) };
};

const extractTestValues = (ocrText) => {
  if (!ocrText) return [];
  const lines = ocrText.split("\n").filter(l => l.trim());
  const results = [];
  const valuePattern = /([A-Za-z\s\/\-\.]+?)\s*[:=]?\s*(\d+\.?\d*)\s*([a-zA-Z\/\%µ]+)?\s*(?:\(?([\d\.\-\s<>]+)?\)?)?/;
  for (const line of lines) {
    const m = line.match(valuePattern);
    if (m && m[2]) {
      const testName = m[1]?.trim();
      if (testName && testName.length > 2 && testName.length < 50) {
        results.push({ testName, value: m[2], unit: m[3]?.trim() || "", referenceRange: m[4]?.trim() || "", rawLine: line.trim() });
      }
    }
  }
  return results.slice(0, 30);
};

module.exports = { classifyDocument, extractTestValues };
