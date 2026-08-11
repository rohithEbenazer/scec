const { generateGroundedAnswer } = require('../ragService');

/**
 * AI Provider Factory & Interface
 * Abstracts Ollama, Gemini, and Local NLP RAG Engine under a unified interface.
 */
class AIProviderFactory {
  static getProvider(preferredProvider = process.env.AI_PROVIDER || 'hybrid') {
    return {
      async generateResponse(query, reportContext) {
        // Delegate to unified grounded RAG service which handles Ollama + Gemini + NLP fallback
        const response = await generateGroundedAnswer(query, reportContext);
        
        // Apply safety guardrails
        const { validateAndSanitizeOutput } = require('../safety/safetyService');
        const sanitized = validateAndSanitizeOutput(response.answer);

        return {
          ...response,
          answer: sanitized.sanitizedText
        };
      }
    };
  }
}

module.exports = { AIProviderFactory };
