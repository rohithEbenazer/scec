/**
 * Hybrid AI RAG Engine
 * Priority:
 *   1. Google Gemini 1.5 Flash (free tier, real LLM)
 *   2. Ollama local model (if running)
 *   3. Smart keyword NLP fallback (offline, instant)
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
const { Ollama } = require('ollama');
const { MASTER_TESTS } = require('../data/masterTests');
const { MASTER_SOURCES } = require('../data/masterSources');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL   = process.env.GEMINI_MODEL   || 'gemini-1.5-flash';
const OLLAMA_HOST    = process.env.OLLAMA_HOST    || 'http://127.0.0.1:11434';
const OLLAMA_MODEL   = process.env.OLLAMA_MODEL   || 'llama3.2';

const ollamaClient = new Ollama({ host: OLLAMA_HOST });

const EMERGENCY_KEYWORDS = [
  'severe chest pain', 'crushing chest pain', 'inability to breathe',
  'severe dyspnea', 'stroke', 'facial drooping', 'slurred speech',
  'anaphylaxis', 'throat closing', 'unconscious', 'heart attack'
];

function buildContext(qLower) {
  const matched = MASTER_TESTS.filter((t) => {
    const nameMatch  = qLower.includes(t.name.toLowerCase()) || qLower.includes(t.canonicalName.toLowerCase());
    const abbrMatch  = t.abbreviations.some((a) => a.length >= 2 && (qLower.includes(a.toLowerCase()) || qLower === a.toLowerCase()));
    const synMatch   = t.synonyms.some((s) => qLower.includes(s.toLowerCase()));
    const loincMatch = t.loincCode && qLower.includes(t.loincCode.toLowerCase());
    const catMatch   = qLower.includes(t.category.join(' ').toLowerCase());
    return nameMatch || abbrMatch || synMatch || loincMatch || catMatch;
  }).slice(0, 3);

  const citations = matched.flatMap((t) =>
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
      verifiedDate: '2026-01-01'
    });
  }

  const contextSnippet = matched.length > 0
    ? matched.map((t) =>
        'Test: ' + t.canonicalName + ' (' + t.abbreviations.join(', ') + ')\n' +
        'Category: ' + t.category.join(', ') + '\n' +
        'Purpose: ' + t.purpose + '\n' +
        'Specimen: ' + t.specimenType.join(', ') + ' | Fasting: ' + (t.fastingRequired ? ('Yes - ' + (t.fastingDurationHours || 8) + 'h') : 'No') + '\n' +
        'High Result: ' + t.highResultMeaning + '\n' +
        'Low Result: ' + t.lowResultMeaning + '\n' +
        'Patient Explanation: ' + t.patientExplanation
      ).join('\n---\n')
    : null;

  return { matched, citations, contextSnippet };
}

function buildSystemPrompt(userQuery, contextSnippet) {
  const context = contextSnippet
    ? 'GROUNDED DATABASE CONTEXT:\n' + contextSnippet
    : 'No specific test found. Use general grounded medical knowledge.';

  return 'You are the AI Medical Research Assistant for a clinical platform called SCEC.\n' +
    'Answer questions about laboratory tests in a friendly, educational, and structured tone.\n' +
    'RULES:\n' +
    '- You are NOT a doctor. Do NOT diagnose or prescribe.\n' +
    '- Use indirect phrasing: "This test measures...", "Values outside range may indicate..."\n' +
    '- Always recommend consulting a healthcare provider.\n' +
    '- Respond in Markdown with headings, bullets, and bold text.\n\n' +
    context + '\n\nUser question: "' + userQuery + '"';
}

async function tryGemini(systemPrompt) {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    throw new Error('Gemini API key not configured');
  }
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
  const result = await model.generateContent(systemPrompt);
  const text = result.response.text();
  if (!text) throw new Error('Empty Gemini response');
  return text;
}

async function tryOllama(userQuery, systemPrompt) {
  const response = await ollamaClient.chat({
    model: OLLAMA_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user',   content: userQuery }
    ],
    options: { temperature: 0.3 }
  });
  const text = response && response.message && response.message.content;
  if (!text) throw new Error('Empty Ollama response');
  return text;
}

function localFallback(qLower, qClean, matched) {
  if (/^(hi|hello|hey|greetings|good morning|good afternoon|who are you|help)\b/i.test(qLower)) {
    return 'Hello! I am your **AI Medical Test & Research Assistant**.\n\n' +
      'I can help you with:\n' +
      '- **Understanding 110+ lab tests** (CBC, TSH, HbA1c, Lipid Panel, etc.)\n' +
      '- **Reference ranges** and what high/low values may mean\n' +
      '- **Fasting & specimen requirements** for each test\n' +
      '- **Lab report analysis** - upload a PDF for AI interpretation\n\n' +
      'What test or question can I help you with today?';
  }

  if (/where.*information|how.*know|source|citation|trusted|authority/i.test(qLower)) {
    return 'All information on this platform is grounded in a **Verified Medical Source Hierarchy**:\n\n' +
      '1. **Tier 1** - CDC, WHO, NIH MedlinePlus, FDA\n' +
      '2. **Tier 2** - AACC, Mayo Clinic Labs, ATA, ADA\n' +
      '3. **Tier 3** - NEJM, The Lancet, JAMA\n\n' +
      'Every AI response is paired with explicit citation links from these authorities.';
  }

  if (matched.length > 0) {
    const t = matched[0];
    return '### ' + t.canonicalName + ' (' + (t.abbreviations.join(', ') || 'N/A') + ')\n\n' +
      '**Category**: ' + t.category.join(' | ') + ' | **LOINC**: `' + (t.loincCode || 'N/A') + '`\n\n' +
      '**Purpose**: ' + t.purpose + '\n\n' +
      '**Specimen & Fasting**: ' + t.specimenType.join(', ') + ' - ' +
        (t.fastingRequired ? 'Fasting required (' + (t.fastingDurationHours || 8) + 'h water-only)' : 'No fasting required') + '\n\n' +
      '**Result Interpretation**:\n' +
      '- High values may indicate: ' + t.highResultMeaning + '\n' +
      '- Low values may indicate: ' + t.lowResultMeaning + '\n\n' +
      '**Patient Explanation**: ' + t.patientExplanation + '\n\n' +
      '*Educational information only. Consult your healthcare provider for personal medical advice.*';
  }

  return '### Research Query: "' + qClean + '"\n\n' +
    'I could not find an exact match in the database.\n\n' +
    '**Try asking about:**\n' +
    '- Complete Blood Count (CBC)\n' +
    '- Thyroid Stimulating Hormone (TSH)\n' +
    '- HbA1c (Glycated Hemoglobin)\n' +
    '- Fasting Blood Glucose\n' +
    '- Lipid Profile\n' +
    '- Serum Creatinine or Liver Function Tests (LFT)\n\n' +
    'You can also upload a lab report PDF for AI-powered interpretation.';
}

const generateGroundedAnswer = async (query, reportContext) => {
  const qClean = (query || '').trim();
  const qLower = qClean.toLowerCase();

  if (EMERGENCY_KEYWORDS.some((kw) => qLower.includes(kw))) {
    return {
      isEmergency: true,
      answer: '**CRITICAL MEDICAL EMERGENCY ALERT**\n\nYour message describes potential emergency symptoms.\n\n**CALL 911 IMMEDIATELY or go to the nearest Emergency Department.**\n\n*Do not rely on AI for acute medical emergencies.*',
      citations: [],
      aiEngine: 'Emergency Interceptor'
    };
  }

  const { matched, citations, contextSnippet } = buildContext(qLower);
  const systemPrompt = buildSystemPrompt(qClean, contextSnippet);

  try {
    const answer = await tryGemini(systemPrompt);
    return { isEmergency: false, answer, citations, aiEngine: 'Google Gemini (' + GEMINI_MODEL + ')' };
  } catch (e1) { /* Gemini unavailable */ }

  try {
    const answer = await tryOllama(qClean, systemPrompt);
    return { isEmergency: false, answer, citations, aiEngine: 'Ollama (' + OLLAMA_MODEL + ')' };
  } catch (e2) { /* Ollama unavailable */ }

  const answer = localFallback(qLower, qClean, matched);
  return { isEmergency: false, answer, citations, aiEngine: 'Local Knowledge Base' };
};

module.exports = { generateGroundedAnswer };
