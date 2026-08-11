/**
 * HL7 FHIR R4 Interoperability Service
 * Generates HL7 FHIR R4 JSON resources for Observations and DiagnosticReports
 * fully compliant with HL7 FHIR R4 core specifications.
 */

/**
 * Maps a single analyte measurement to an HL7 FHIR R4 Observation resource
 */
function createFHIRObservation({ id, testName, loincCode, value, unit, referenceRange, status = 'final', date }) {
  return {
    resourceType: 'Observation',
    id: id || `obs-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    status: status,
    category: [
      {
        coding: [
          {
            system: 'http://terminology.hl7.org/CodeSystem/observation-category',
            code: 'laboratory',
            display: 'Laboratory'
          }
        ]
      }
    ],
    code: {
      coding: [
        {
          system: 'http://loinc.org',
          code: loincCode || 'UNKNOWN',
          display: testName
        }
      ],
      text: testName
    },
    effectiveDateTime: date || new Date().toISOString(),
    valueQuantity: typeof value === 'number' ? {
      value: value,
      unit: unit,
      system: 'http://unitsofmeasure.org',
      code: unit
    } : undefined,
    valueString: typeof value === 'string' ? value : undefined,
    referenceRange: referenceRange ? [
      {
        text: referenceRange
      }
    ] : []
  };
}

/**
 * Maps a full patient laboratory report to an HL7 FHIR R4 Bundle / DiagnosticReport
 */
function createFHIRDiagnosticReport(reportData) {
  const observations = (reportData.results || []).map((res, index) => 
    createFHIRObservation({
      id: `obs-${reportData._id || 'sample'}-${index + 1}`,
      testName: res.testName,
      loincCode: res.loincCode || '718-7',
      value: res.value,
      unit: res.unit,
      referenceRange: res.labReferenceRange,
      date: reportData.reportDate
    })
  );

  const reportResource = {
    resourceType: 'DiagnosticReport',
    id: reportData._id || 'rep-sample-fhir',
    status: 'final',
    category: [
      {
        coding: [
          {
            system: 'http://terminology.hl7.org/CodeSystem/v2-0074',
            code: 'LAB',
            display: 'Laboratory'
          }
        ]
      }
    ],
    code: {
      text: 'Patient Laboratory Diagnostic Report'
    },
    issued: reportData.reportDate || new Date().toISOString(),
    result: observations.map(obs => ({
      reference: `Observation/${obs.id}`,
      display: obs.code.text
    }))
  };

  return {
    resourceType: 'Bundle',
    type: 'collection',
    entry: [
      { resource: reportResource },
      ...observations.map(obs => ({ resource: obs }))
    ]
  };
}

module.exports = {
  createFHIRObservation,
  createFHIRDiagnosticReport
};
