const { v4: uuidv4 } = require('uuid');

/**
 * Middleware to assign a unique Request ID to every incoming HTTP request.
 * Useful for distributed tracing across Express, OCR worker, and AI services.
 */
function requestIdMiddleware(req, res, next) {
  const existingId = req.headers['x-request-id'];
  const requestId = existingId || uuidv4();

  req.id = requestId;
  res.setHeader('X-Request-ID', requestId);

  next();
}

module.exports = { requestIdMiddleware };
