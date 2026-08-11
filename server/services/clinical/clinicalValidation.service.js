const { normalizeUnit } = require('./unitNormalization.service');
const { evaluateReferenceRange } = require('./referenceRange.service');
const { checkCriticalValue } = require('./criticalValue.service');

/**
 * Master Clinical Validation Engine Pipeline
 * PDF / Lab Result -> Extract -> Validate -> Normalize Unit -> Reference Range -> Critical Value Check -> AI Explanation -> Doctor Review
 */
function processClinicalAnalyte({ testName, value, unit, referenceRange, sex, ageYears }) {
  // 1. Normalize Unit
  const norm = normalizeUnit(testName, value, unit);
  const targetVal = norm.isConverted ? norm.normalizedValue : value;

  // 2. Deterministic Reference Range Evaluation
  const refEval = evaluateReferenceRange({
    testName,
    value: targetVal,
    unit: norm.targetUnit,
    referenceRange,
    sex,
    ageYears
  });

  // 3. Critical Panic Value Check
  const critEval = checkCriticalValue(testName, targetVal);

  return {
    testName,
    rawInput: { value, unit },
    normalized: norm,
    interpretation: refEval,
    criticalAlert: critEval
  };
}

module.exports = { processClinicalAnalyte };
