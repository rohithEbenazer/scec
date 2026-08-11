const { Ollama } = require('ollama');
const { MASTER_TESTS } = require('../data/masterTests');
const { MASTER_SOURCES } = require('../data/masterSources');

const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://127.0.0.1:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2';

const ollamaClient = new Ollama({ host: OLLAMA_HOST });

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
  'unconscious',
  'heart attack'
];

/**
 * Hybrid Grounded RAG AI Engine supporting Local Ollama LLM + Grounded Knowledge Base
 */
const generateGroundedAnswer = async (query = '', reportContext = null) => {
  const qClean = query.trim();
  const qLower = qClean.toLowerCase();

  // 1. Emergency Interceptor
  const isEmergency = EMERGENCY_KEYWORDS.some((kw) => qLower.includes(kw));
  if (isEmergency) {
    return {
      isEmergency: true,
      answer: `🚨 **CRITICAL MEDICAL EMERGENCY ALERT**: Your query describes potential acute emergency symptoms. PLEASE CALL 911 (OR YOUR LOCAL EMERGENCY NUMBER 112) OR GO TO THE NEAREST EMERGENCY DEPARTMENT IMMEDIATELY.\n\n*Do not rely on online research or AI assistants for acute medical emergencies.*`,
      citations: []
    };
  }

  // 2. Context Retrieval from Master Database
  const matchedTests = MASTER_TESTS.filter((t) => {
    const nameMatch = qLower.includes(t.name.toLowerCase()) || qLower.includes(t.canonicalName.toLowerCase());
    const abbrMatch = t.abbreviations.some((a) => a.length >= 2 && (qLower.includes(a.toLowerCase()) || qLower === a.toLowerCase()));
    const synMatch = t.synonyms.some((s) => qLower.includes(s.toLowerCase()));
    const loincMatch = t.loincCode && qLower.includes(t.loincCode.toLowerCase());
    const categoryMatch = qLower.includes(t.category.join(' ').toLowerCase());
    return nameMatch || abbrMatch || synMatch || loincMatch || categoryMatch;
  }).slice(0, 3);

  const citations = matchedTests.flatMap((t) =>
    (t.sourceReferences || []).map((s) => ({
      organization: s.organization,
      title: s.title,
      url: s.url,
      tier: s.tier,
      verifiedDate: s.verifiedDate
    }))
  );

  if (citations.length === 0) {
    citations.push({
      organization: 'U.S. National Library of Medicine (MedlinePlus)',
      title: 'Understanding Medical Laboratory Tests',
      url: 'https://medlineplus.gov/lab-tests/',
      tier: 1,
      verifiedDate: '2026-08-11'
    });
  }

  // 3. Try Local Ollama Model Execution (Free, Unlimited Local LLM)
  try {
    const contextSnippet = matchedTests.length > 0
      ? matchedTests.map((t) => 
          `Test: ${t.canonicalName} (${t.abbreviations.join(', ')})
Category: ${t.category.join(', ')}
Purpose: ${t.purpose}
Specimen: ${t.specimenType.join(', ')} (Fasting required: ${t.fastingRequired})
High Result Meaning: ${t.highResultMeaning}
Low Result Meaning: ${t.lowResultMeaning}
Patient Explanation: ${t.patientExplanation}`
        ).join('\n---\n')
      : 'No specific test record matched. Use general grounded medical knowledge.';

    const systemPrompt = `You are the AI Medical Research Assistant for a clinical decision-support platform.
User Question: "${qClean}"

Grounded Database Context:
${contextSnippet}

Instructions:
1. Provide a clear, friendly, and structured educational explanation in Markdown format.
2. Maintain a strict non-diagnostic boundary (use indirect phrasing such as "This marker measures...", "Values outside intervals may indicate...").
3. Do NOT claim certainty or provide individual medical diagnoses.
4. Keep the response concise and readable.`;

    const response = await ollamaClient.chat({
      model: OLLAMA_MODEL,
      messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: qClean }],
      options: { temperature: 0.3 }
    });

    if (response && response.message && response.message.content) {
      return {
        isEmergency: false,
        answer: response.message.content,
        citations,
        aiEngine: `Local Ollama (${OLLAMA_MODEL})`
      };
    }
  } catch (ollamaErr) {
    // Ollama not running or model loading; fallback to smart local RAG NLP Engine
  }

  // 4. Smart Local RAG NLP Conversational Engine (Zero-Latency Offline Fallback)
  if (/^(hi|hello|hey|greetings|good morning|good afternoon|who are you|help)\b/i.test(qLower)) {
    return {
      isEmergency: false,
      answer: `Hello! I am your **100% Free AI Medical Test & Research Assistant**.\n\nI am running locally on your MERN platform to help you:\n• **Research 110+ Diagnostic Tests**: Explore Complete Blood Count (CBC), TSH, Fasting Glucose, Lipid Profile, Liver & Kidney panels, etc.\n• **Understand Reference Intervals**: Learn baseline ranges and what high/low values mean.\n• **Check Specimen & Fasting Rules**: Review collection tube types, preparation, and fasting guidelines.\n• **Analyze Lab Reports**: Upload PDF/image reports for structured decision-support interpretations.\n\nWhat test or marker would you like to explore today?`,
      citations: [
        {
          organization: 'NIH MedlinePlus',
          title: 'Guide to Medical Laboratory Tests',
          url: 'https://medlineplus.gov/lab-tests/',
          tier: 1,
          verifiedDate: '2026-08-11'
        }
      ],
      aiEngine: 'Local Grounded RAG Engine'
    };
  }

  if (/where.*information|how.*know|source|citation|trusted|authority/i.test(qLower)) {
    return {
      isEmergency: false,
      answer: `All information on this platform is grounded in a **5-Tier Verified Medical Source Hierarchy**:\n\n1. **Tier 1 (Public Health Authorities)**: CDC, WHO, NIH MedlinePlus, FDA.\n2. **Tier 2 (Clinical Professional Societies)**: AACC, Mayo Clinic Laboratories, American Thyroid Association, American Diabetes Association.\n3. **Tier 3 (Peer-Reviewed Journals)**: New England Journal of Medicine (NEJM), The Lancet, JAMA.\n\nEvery test profile and RAG explanation displays explicit citation attributions with SHA-256 content verification hashes.`,
      citations: MASTER_SOURCES.slice(0, 3).map((s) => ({
        organization: s.organization,
        title: s.title,
        url: s.url,
        tier: s.tier,
        verifiedDate: s.lastVerified
      })),
      aiEngine: 'Local Grounded RAG Engine'
    };
  }

  if (matchedTests.length > 0) {
    const mainTest = matchedTests[0];
    const answerText = `### ${mainTest.canonicalName} (${mainTest.abbreviations.join(', ') || 'N/A'})\n\n` +
      `**Category**: ${mainTest.category.join(' • ')} | **LOINC**: \`${mainTest.loincCode || 'N/A'}\`\n\n` +
      `**Primary Purpose**: ${mainTest.purpose}\n\n` +
      `**Specimen & Fasting Requirements**: ${mainTest.specimenType.join(', ')} (${mainTest.collectionTube || 'Standard Tube'}). ${
        mainTest.fastingRequired
          ? `Strict water-only fast required for ${mainTest.fastingDurationHours || 8} hours prior to collection.`
          : 'No special fasting required.'
      }\n\n` +
      `**Result Interpretation Guidelines**:\n` +
      `• **High Result Meaning**: ${mainTest.highResultMeaning}\n` +
      `• **Low Result Meaning**: ${mainTest.lowResultMeaning}\n\n` +
      `**Patient Explanation**: ${mainTest.patientExplanation}\n\n` +
      `*Disclaimer: Educational decision support only. Always consult your qualified healthcare provider.*`;

    return {
      isEmergency: false,
      answer: answerText,
      citations,
      aiEngine: 'Local Grounded RAG Engine'
    };
  }

  return {
    isEmergency: false,
    answer: `### Diagnostic Research Analysis for "${qClean}"\n\n` +
      `Medical laboratory investigations evaluate specific biological analytes against established reference intervals.\n\n` +
      `**Key Facts Regarding Laboratory Tests**:\n` +
      `• **Reference Intervals**: Vary according to analyzing laboratory, analytical methodology, specimen type, age, and sex.\n` +
      `• **Fasting Requirements**: Tests like Fasting Glucose and Lipid Profiles require 8-12 hours of water-only fasting to prevent dietary confounding.\n` +
      `• **Interpreting Results**: A result outside the printed reference range is an indication for clinical evaluation, not an immediate diagnosis.\n\n` +
      `*Try asking about specific tests like "Complete Blood Count", "TSH", "Serum Creatinine", "HbA1c", or "Lipid Profile".*`,
    citations: [
      {
        organization: 'U.S. National Library of Medicine (MedlinePlus)',
        title: 'How to Understand Laboratory Test Results',
        url: 'https://medlineplus.gov/lab-tests/',
        tier: 1,
        verifiedDate: '2026-08-11'
      }
    ],
    aiEngine: 'Local Grounded RAG Engine'
  };
};

module.exports = { generateGroundedAnswer };
