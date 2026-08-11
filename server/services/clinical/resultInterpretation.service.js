const { normalizeUnit } = require('./unitNormalization.service');
const { evaluateReferenceRange } = require('./referenceRange.service');
const { checkCriticalValue } = require('./criticalValue.service');

/**
 * Result Interpretation Service
 * Classifies lab result values into structured clinical interpretations:
 * NORMAL, LOW, HIGH, CRITICAL_PANIC_LOW, CRITICAL_PANIC_HIGH
 */
function interpretLabResult({ testName, rawValue, rawUnit, referenceRange, sex, ageYears }) {
  // 1. Normalize unit
  const norm = normalizeUnit(testName, rawValue, rawUnit);
  const targetVal = norm.isConverted ? norm.normalizedValue : rawValue;

  // 2. Reference range evaluation
  const refEval = evaluateReferenceRange({
    testName,
    value: targetVal,
    unit: norm.targetUnit,
    referenceRange,
    sex,
    ageYears
  });

  // 3. Critical panic value check
  const critEval = checkCriticalValue(testName, targetVal);

  const finalStatus = critEval.isCritical ? critEval.severity : refEval.status;

  return {
    testName,
    rawValue,
    rawUnit,
    normalizedValue: targetVal,
    normalizedUnit: norm.targetUnit,
    status: finalStatus,
    isAbnormal: refEval.isAbnormal || critEval.isCritical,
    isCritical: critEval.isCritical,
    panicMessage: critEval.panicMessage || null,
    referenceRangeMin: refEval.min,
    referenceRangeMax: refEval.max
  };
}

module.exports = { interpretLabResult };
