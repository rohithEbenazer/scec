/**
 * Medical Safety & Output Validation Guardrails Service
 * Enforces educational non-diagnostic boundaries on all AI/RAG outputs.
 */

const DIAGNOSIS_PATTERNS = [
  /\byou have\b/i,
  /\byou suffer from\b/i,
  /\bthis confirms you have\b/i,
  /\bdiagnosed with\b/i,
  /\bprescribe\b/i,
  /\btake this medication\b/i,
  /\bdosage of\b/i
];

const MANDATORY_DISCLAIMER = `\n\n*Educational & Decision-Support Disclaimer: This information is provided for research and educational purposes only. Laboratory values vary by method, specimen, age, and sex, and must be interpreted by a qualified healthcare professional.*`;

/**
 * Validates and sanitizes AI output to ensure compliance with non-diagnostic rules
 */
function validateAndSanitizeOutput(rawOutput) {
  if (!rawOutput) return rawOutput;

  let sanitized = rawOutput;
  let nonDiagnosticViolation = false;

  // Replace direct diagnostic statements with indirect educational phrasing
  DIAGNOSIS_PATTERNS.forEach(pattern => {
    if (pattern.test(sanitized)) {
      nonDiagnosticViolation = true;
      sanitized = sanitized.replace(pattern, 'laboratory patterns associated with this marker may relate to');
    }
  });

  // Ensure mandatory disclaimer is attached if missing
  if (!sanitized.includes('Disclaimer:')) {
    sanitized += MANDATORY_DISCLAIMER;
  }

  return {
    sanitizedText: sanitized,
    wasModified: nonDiagnosticViolation
  };
}

module.exports = {
  validateAndSanitizeOutput,
  MANDATORY_DISCLAIMER
};
