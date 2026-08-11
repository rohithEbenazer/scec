const { z } = require('zod');

/**
 * Zod Schema for Structured AI Analysis Output
 */
const AIAnalysisSchema = z.object({
  summary: z.string().min(1, 'Summary required'),
  findings: z.array(z.object({
    testName: z.string(),
    value: z.any().optional(),
    unit: z.string().optional(),
    status: z.enum(['NORMAL', 'LOW', 'HIGH', 'CRITICAL_PANIC_LOW', 'CRITICAL_PANIC_HIGH', 'INDETERMINATE']),
    explanation: z.string()
  })).default([]),
  limitations: z.array(z.string()).default([
    'This AI output is educational decision-support and does not constitute clinical diagnosis.'
  ]),
  citations: z.array(z.object({
    organization: z.string(),
    title: z.string(),
    url: z.string()
  })).default([])
});

/**
 * Validates raw AI JSON output against Zod schema
 */
function validateAIStructuredOutput(rawJson) {
  try {
    const parsedObj = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
    const validated = AIAnalysisSchema.parse(parsedObj);
    return {
      isValid: true,
      data: validated
    };
  } catch (err) {
    return {
      isValid: false,
      error: err.message,
      data: null
    };
  }
}

module.exports = {
  AIAnalysisSchema,
  validateAIStructuredOutput
};
