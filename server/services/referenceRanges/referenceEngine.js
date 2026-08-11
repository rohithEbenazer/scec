/**
 * Deterministic Reference Range Evaluation Engine
 * Evaluates laboratory results deterministically using printed report ranges
 * before passing structured status to AI for educational explanation.
 */

function evaluateAnalyteResult({ testName, value, unit, labReferenceRange }) {
  if (value === undefined || value === null || isNaN(Number(value))) {
    return {
      status: 'unknown',
      statusLabel: 'Indeterminate',
      explanation: 'Result value is non-numeric or qualitative.'
    };
  }

  const numVal = Number(value);

  // Parse reference interval min and max (e.g. "13.5 - 17.5 g/dL" or "70 - 99")
  const rangeMatch = String(labReferenceRange || '').match(/([\d.]+)\s*[-–]\s*([\d.]+)/);

  if (!rangeMatch) {
    return {
      status: 'unknown',
      statusLabel: 'Reference Range Unavailable',
      explanation: 'Laboratory reference interval not provided on report.'
    };
  }

  const minVal = parseFloat(rangeMatch[1]);
  const maxVal = parseFloat(rangeMatch[2]);

  let status = 'normal';
  let statusLabel = 'Normal';

  if (numVal < minVal) {
    status = 'low';
    statusLabel = 'Below Reference Interval';
  } else if (numVal > maxVal) {
    status = 'high';
    statusLabel = 'Above Reference Interval';
  }

  // Check critical thresholds (e.g., severe hypoglycemia < 40 or severe anemia < 7)
  let isCritical = false;
  if ((testName.toLowerCase().includes('glucose') && numVal < 40) ||
      (testName.toLowerCase().includes('hemoglobin') && numVal < 7.0) ||
      (testName.toLowerCase().includes('troponin') && numVal > 0.4)) {
    status = 'critical';
    statusLabel = 'CRITICAL ALERT VALUE';
    isCritical = true;
  }

  return {
    status,
    statusLabel,
    isCritical,
    minVal,
    maxVal,
    numVal
  };
}

module.exports = { evaluateAnalyteResult };
