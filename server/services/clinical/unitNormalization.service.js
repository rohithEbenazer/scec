/**
 * Analyte Unit Normalization Service
 * Performs stoichiometric unit conversions for clinical laboratory analytes.
 */
const CONVERSION_FACTORS = {
  GLUCOSE: { 'mmol/l': 18.018, 'mg/dl': 1, 'g/l': 100 },
  CREATININE: { 'umol/l': 0.0113, 'mg/dl': 1, 'mg/l': 0.1 },
  BILIRUBIN: { 'umol/l': 0.0585, 'mg/dl': 1 },
  CHOLESTEROL: { 'mmol/l': 38.67, 'mg/dl': 1 },
  HEMOGLOBIN: { 'g/l': 0.1, 'g/dl': 1, 'mmol/l': 1.61 }
};

function normalizeUnit(analyteName, rawValue, rawUnit) {
  if (rawValue === undefined || rawValue === null || isNaN(Number(rawValue))) {
    return { normalizedValue: null, targetUnit: rawUnit, isConverted: false };
  }

  const numVal = Number(rawValue);
  const cleanName = (analyteName || '').toUpperCase();
  const cleanUnit = (rawUnit || '').toLowerCase().trim();

  const analyteFactors = Object.keys(CONVERSION_FACTORS).find(k => cleanName.includes(k));

  if (analyteFactors && CONVERSION_FACTORS[analyteFactors][cleanUnit]) {
    const factor = CONVERSION_FACTORS[analyteFactors][cleanUnit];
    const converted = numVal * factor;
    return {
      normalizedValue: parseFloat(converted.toFixed(2)),
      targetUnit: 'mg/dL',
      conversionFactor: factor,
      isConverted: true
    };
  }

  return {
    normalizedValue: numVal,
    targetUnit: rawUnit,
    isConverted: false
  };
}

module.exports = { normalizeUnit };
