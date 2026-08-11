/**
 * Critical Value Interceptor Service
 * Identifies life-threatening medical lab panic values requiring immediate clinical alerting.
 */
const CRITICAL_THRESHOLDS = [
  { namePattern: 'GLUCOSE', minPanic: 40, maxPanic: 450, unit: 'mg/dL', panicMessage: 'Severe Hypoglycemia / Hyperglycemic Crisis' },
  { namePattern: 'HEMOGLOBIN', minPanic: 7.0, maxPanic: 20.0, unit: 'g/dL', panicMessage: 'Critical Anemia / Severe Transfusion Need Risk' },
  { namePattern: 'TROPONIN', maxPanic: 0.4, unit: 'ng/mL', panicMessage: 'Acute Myocardial Infarction / Cardiac Injury Marker' },
  { namePattern: 'POTASSIUM', minPanic: 2.8, maxPanic: 6.2, unit: 'mmol/L', panicMessage: 'Severe Hypokalemia / Hyperkalemia Cardiac Arrhythmia Risk' },
  { namePattern: 'PLATELET', minPanic: 20000, maxPanic: 1000000, unit: '/uL', panicMessage: 'Critical Thrombocytopenia Spontaneous Bleeding Risk' }
];

function checkCriticalValue(analyteName, numericValue) {
  if (numericValue === undefined || numericValue === null || isNaN(Number(numericValue))) {
    return { isCritical: false };
  }

  const numVal = Number(numericValue);
  const upperName = String(analyteName || '').toUpperCase();

  const threshold = CRITICAL_THRESHOLDS.find(t => upperName.includes(t.namePattern));
  if (!threshold) return { isCritical: false };

  let isCritical = false;
  let severity = 'HIGH';

  if (threshold.minPanic && numVal < threshold.minPanic) {
    isCritical = true;
    severity = 'CRITICAL_PANIC_LOW';
  } else if (threshold.maxPanic && numVal > threshold.maxPanic) {
    isCritical = true;
    severity = 'CRITICAL_PANIC_HIGH';
  }

  if (isCritical) {
    return {
      isCritical: true,
      severity,
      panicMessage: threshold.panicMessage,
      analyteName,
      numericValue,
      threshold
    };
  }

  return { isCritical: false };
}

module.exports = { checkCriticalValue };
