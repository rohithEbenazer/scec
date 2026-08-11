/**
 * Reference Range Evaluation Service
 * Evaluates lab report values deterministically against reference intervals.
 */
function evaluateReferenceRange({ testName, value, unit, referenceRange, sex = 'Both', ageYears = 30 }) {
  if (value === undefined || value === null || isNaN(Number(value))) {
    return {
      status: 'INDETERMINATE',
      isAbnormal: false,
      min: null,
      max: null
    };
  }

  const numVal = Number(value);
  const rangeMatch = String(referenceRange || '').match(/([\d.]+)\s*[-–]\s*([\d.]+)/);

  if (!rangeMatch) {
    return {
      status: 'UNKNOWN_RANGE',
      isAbnormal: false,
      min: null,
      max: null
    };
  }

  const min = parseFloat(rangeMatch[1]);
  const max = parseFloat(rangeMatch[2]);

  let status = 'NORMAL';
  let isAbnormal = false;

  if (numVal < min) {
    status = 'LOW';
    isAbnormal = true;
  } else if (numVal > max) {
    status = 'HIGH';
    isAbnormal = true;
  }

  return {
    status,
    isAbnormal,
    min,
    max,
    numVal
  };
}

module.exports = { evaluateReferenceRange };
