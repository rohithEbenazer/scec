/**
 * Analyte-Aware Unit Conversion Engine
 * Performs precise stoichiometry conversions between US Conventional and SI Metric units.
 * Never applies generic conversion factors without analyte context.
 */

const CONVERSION_REGISTRY = {
  glucose: {
    'mg/dL->mmol/L': (val) => (val / 18.018).toFixed(2),
    'mmol/L->mg/dL': (val) => (val * 18.018).toFixed(1),
    formula: '1 mmol/L = 18.018 mg/dL (Molecular weight = 180.16 g/mol)',
    canonicalUnits: ['mg/dL', 'mmol/L']
  },
  creatinine: {
    'mg/dL->umol/L': (val) => (val * 88.4).toFixed(1),
    'umol/L->mg/dL': (val) => (val / 88.4).toFixed(2),
    formula: '1 mg/dL = 88.4 umol/L (Molecular weight = 113.12 g/mol)',
    canonicalUnits: ['mg/dL', 'umol/L']
  },
  bilirubin: {
    'mg/dL->umol/L': (val) => (val * 17.1).toFixed(1),
    'umol/L->mg/dL': (val) => (val / 17.1).toFixed(2),
    formula: '1 mg/dL = 17.1 umol/L (Molecular weight = 584.66 g/mol)',
    canonicalUnits: ['mg/dL', 'umol/L']
  },
  calcium: {
    'mg/dL->mmol/L': (val) => (val * 0.2495).toFixed(2),
    'mmol/L->mg/dL': (val) => (val / 0.2495).toFixed(1),
    formula: '1 mg/dL = 0.2495 mmol/L (Atomic weight = 40.08 g/mol)',
    canonicalUnits: ['mg/dL', 'mmol/L']
  },
  cholesterol: {
    'mg/dL->mmol/L': (val) => (val * 0.02586).toFixed(2),
    'mmol/L->mg/dL': (val) => (val / 0.02586).toFixed(1),
    formula: '1 mg/dL = 0.02586 mmol/L (Molecular weight = 386.65 g/mol)',
    canonicalUnits: ['mg/dL', 'mmol/L']
  },
  hemoglobin: {
    'g/dL->g/L': (val) => (val * 10).toFixed(0),
    'g/L->g/dL': (val) => (val / 10).toFixed(1),
    'g/dL->mmol/L': (val) => (val * 0.6206).toFixed(2),
    formula: '1 g/dL = 10 g/L = 0.6206 mmol/L Fe',
    canonicalUnits: ['g/dL', 'g/L', 'mmol/L']
  },
  thyroxine: {
    'ug/dL->nmol/L': (val) => (val * 12.87).toFixed(1),
    'nmol/L->ug/dL': (val) => (val / 12.87).toFixed(2),
    formula: '1 ug/dL = 12.87 nmol/L (Molecular weight = 776.87 g/mol)',
    canonicalUnits: ['ug/dL', 'nmol/L']
  }
};

/**
 * Converts a value for a specific analyte between units.
 */
function convertUnit({ analyteKey, value, fromUnit, toUnit }) {
  if (!analyteKey || value === undefined || !fromUnit || !toUnit) {
    throw new Error('Missing required arguments: analyteKey, value, fromUnit, toUnit');
  }

  const key = analyteKey.toLowerCase();
  const analyteConfig = CONVERSION_REGISTRY[key];

  if (!analyteConfig) {
    return {
      supported: false,
      message: `No specific conversion formula registered for analyte '${analyteKey}'. Requires manual verification.`,
      originalValue: value,
      originalUnit: fromUnit
    };
  }

  if (fromUnit === toUnit) {
    return {
      supported: true,
      convertedValue: Number(value),
      targetUnit: toUnit,
      formula: 'Identical unit (No conversion required)',
      analyte: key
    };
  }

  const routeKey = `${fromUnit}->${toUnit}`;
  const converterFn = analyteConfig[routeKey];

  if (!converterFn) {
    return {
      supported: false,
      message: `Direct conversion from ${fromUnit} to ${toUnit} for ${key} is not supported. Supported units: ${analyteConfig.canonicalUnits.join(', ')}`,
      originalValue: value,
      originalUnit: fromUnit
    };
  }

  const convertedVal = Number(converterFn(Number(value)));

  return {
    supported: true,
    analyte: key,
    originalValue: Number(value),
    originalUnit: fromUnit,
    convertedValue: convertedVal,
    targetUnit: toUnit,
    formula: analyteConfig.formula,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  convertUnit,
  CONVERSION_REGISTRY
};
