const { MASTER_TESTS } = require('../data/masterTests');
const { MASTER_SOURCES } = require('../data/masterSources');

const EMERGENCY_KEYWORDS = [
  'severe chest pain',
  'crushing chest pain',
  'inability to breathe',
  'severe dyspnea',
  'stroke',
  'facial drooping',
  'slurred speech',
  'anaphylaxis',
  'throat closing',
  'unconscious'
];

const generateGroundedAnswer = (query = '', reportContext = null) => {
  const qLower = query.toLowerCase();

  // Emergency Interceptor
  const isEmergency = EMERGENCY_KEYWORDS.some((kw) => qLower.includes(kw));
  if (isEmergency) {
    return {
      isEmergency: true,
      answer: `CRITICAL MEDICAL EMERGENCY ALERT: The symptoms or query describe a potential life-threatening emergency. PLEASE CALL 911 OR VISIT THE NEAREST EMERGENCY ROOM IMMEDIATELY. Do not rely on online research or AI analysis for acute emergency care.`,
      citations: []
    };
  }

  // Find relevant test from master catalog
  const matchedTest = MASTER_TESTS.find(
    (t) =>
      qLower.includes(t.name.toLowerCase()) ||
      t.abbreviations.some((a) => qLower.includes(a.toLowerCase())) ||
      t.synonyms.some((s) => qLower.includes(s.toLowerCase())) ||
      qLower.includes(t.canonicalName.toLowerCase())
  );

  let answerText = '';
  let citations = [];

  if (matchedTest) {
    answerText = `### ${matchedTest.canonicalName}\n\n` +
      `**Purpose & Clinical Overview**: ${matchedTest.purpose}\n\n` +
      `**Sample & Fasting Requirements**: Specimen: ${matchedTest.specimenType.join(', ')}. ${matchedTest.preparation} (Fasting required: ${matchedTest.fastingRequired ? 'Yes, ' + (matchedTest.fastingDurationHours || 8) + ' hours' : 'No'}).\n\n` +
      `**Interpretation Guidelines**:\n` +
      `- **High Result Meaning**: ${matchedTest.highResultMeaning}\n` +
      `- **Low Result Meaning**: ${matchedTest.lowResultMeaning}\n\n` +
      `**Educational Explanation**: ${matchedTest.patientExplanation}\n\n` +
      `*Disclaimer: This information is for educational research only and does not constitute clinical diagnosis.*`;

    citations = (matchedTest.sourceReferences && matchedTest.sourceReferences.map((s) => ({
      organization: s.organization,
      title: s.title,
      url: s.url,
      tier: s.tier,
      verifiedDate: s.verifiedDate
    }))) || [
      {
        organization: 'MedlinePlus / NIH',
        title: `${matchedTest.canonicalName} Summary`,
        url: 'https://medlineplus.gov/lab-tests/',
        tier: 1,
        verifiedDate: '2026-08-11'
      }
    ];
  } else {
    answerText = `Based on verified medical test documentation, laboratory tests are evaluated against specific laboratory reference intervals. ` +
      `Reference intervals vary according to analytical method, specimen type, age, and sex. ` +
      `To research a specific test, try searching for standard canonical test names such as "Complete Blood Count", "TSH", "Fasting Glucose", "Creatinine", or "Troponin".`;

    citations = [
      {
        organization: 'U.S. National Library of Medicine (MedlinePlus)',
        title: 'Understanding Medical Laboratory Tests',
        url: 'https://medlineplus.gov/lab-tests/',
        tier: 1,
        verifiedDate: '2026-08-11'
      }
    ];
  }

  return {
    isEmergency: false,
    answer: answerText,
    citations
  };
};

module.exports = { generateGroundedAnswer };
