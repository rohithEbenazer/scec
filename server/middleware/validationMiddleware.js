const { AppError } = require('./errorHandler');

/**
 * Zod Schema Request Validation Middleware
 */
function validateSchema(schema) {
  return (req, res, next) => {
    try {
      if (schema.body) {
        req.body = schema.body.parse(req.body);
      }
      if (schema.params) {
        req.params = schema.params.parse(req.params);
      }
      if (schema.query) {
        req.query = schema.query.parse(req.query);
      }
      next();
    } catch (err) {
      const issueMsgs = err.errors ? err.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ') : err.message;
      next(new AppError(`Validation Failed: ${issueMsgs}`, 400, 'INVALID_INPUT'));
    }
  };
}

module.exports = { validateSchema };
