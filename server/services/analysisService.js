const { MASTER_TESTS } = require('../data/masterTests');
const { MASTER_SOURCES } = require('../data/masterSources');

const analyzeReportResults = (report) => {
  const disclaimer = 'EDUCATIONAL & DECISION SUPPORT INFORMATION ONLY. THIS PLATFORM DOES NOT PROVIDE MEDICAL DIAGNOSES. CONSULT A QUALIFIED PHYSICIAN FOR CLINICAL EVALUATION.';
  const criticalAlerts = [];
  const analyteInterpretations = [];

  report.results.forEach((item) => {
    // Find canonical test matching slug or name
    const canonical = MASTER_TESTS.find(
      (t) => t.slug === item.matchedTestSlug || t.canonicalName.toLowerCase().includes(item.canonicalTestName.toLowerCase())
    );

    let statusLabel = 'Within Laboratory Reference Interval';
    let explanation = '';
    let possibleNonDiagnosticFactors = [];
    let questionsForClinician = [];
    let relatedTestsToDiscuss = [];
    let isCriticalAlert = false;

    if (item.flag === 'low') {
      statusLabel = 'Below Laboratory Reference Interval';
      explanation = canonical
        ? canonical.lowResultMeaning
        : `The reported value of ${item.numericValue} ${item.unit} is below the laboratory's indicated lower threshold of ${item.labReferenceMin} ${item.unit}.`;
      possibleNonDiagnosticFactors = canonical ? canonical.falseNegativeFactors.concat(canonical.factorsAffectingResults) : ['Hydration', 'Diet', 'Medications'];
      questionsForClinician = [
        `What potential non-disease factors could contribute to this lower value?`,
        `Are there specific follow-up baseline tests recommended?`
      ];
      relatedTestsToDiscuss = canonical ? canonical.followUpTests : [];
    } else if (item.flag === 'high') {
      statusLabel = 'Above Laboratory Reference Interval';
      explanation = canonical
        ? canonical.highResultMeaning
        : `The reported value of ${item.numericValue} ${item.unit} is above the laboratory's indicated upper threshold of ${item.labReferenceMax} ${item.unit}.`;
      possibleNonDiagnosticFactors = canonical ? canonical.falsePositiveFactors.concat(canonical.factorsAffectingResults) : ['Recent meal', 'Strenuous exercise', 'Supplements'];
      questionsForClinician = [
        `Does this result correlate with my current symptoms or health history?`,
        `Should this test be repeated to confirm baseline accuracy?`
      ];
      relatedTestsToDiscuss = canonical ? canonical.followUpTests : [];
    } else if (item.flag === 'critical') {
      statusLabel = 'CRITICAL ALERT - Outside Reference Interval';
      isCriticalAlert = true;
      criticalAlerts.push(`Critical Flag on ${item.canonicalTestName}: Reported value ${item.numericValue} ${item.unit} requires prompt clinical review.`);
      explanation = canonical ? canonical.highResultMeaning : 'Value requires immediate physician evaluation.';
    }

    // Attach Tier 1-2 source citations
    const sources = (canonical && canonical.sourceReferences) || [
      {
        organization: 'MedlinePlus / U.S. National Library of Medicine (NIH)',
        title: 'Laboratory Test Reference Guides',
        url: 'https://medlineplus.gov/lab-tests/',
        tier: 1,
        verifiedDate: '2026-08-11'
      }
    ];

    analyteInterpretations.push({
      testName: item.canonicalTestName,
      canonicalSlug: item.matchedTestSlug,
      reportedValue: item.numericValue !== undefined ? item.numericValue : item.qualitativeValue,
      unit: item.unit,
      labReferenceRange: item.labReferenceRangeRaw,
      status: item.flag,
      statusLabel,
      explanation,
      possibleNonDiagnosticFactors,
      questionsForClinician,
      relatedTestsToDiscuss,
      sources,
      isCriticalAlert
    });
  });

  const abnormalCount = analyteInterpretations.filter((a) => a.status !== 'normal').length;
  const overallSummary = `Report Analysis Complete. ${analyteInterpretations.length} analyte(s) evaluated against the laboratory's provided reference intervals. ${abnormalCount} value(s) identified outside the specified reference bounds.`;

  return {
    reportId: report.reportNumber || report._id,
    analysisTimestamp: new Date().toISOString(),
    disclaimer,
    overallSummary,
    analyteInterpretations,
    criticalAlerts
  };
};

module.exports = { analyzeReportResults };
