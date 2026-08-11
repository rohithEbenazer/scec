class AppError extends Error {
  constructor(message, statusCode = 500, errorCode = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || err.status || 500;
  const errorCode = err.errorCode || 'INTERNAL_ERROR';
  const requestId = req.id || 'N/A';

  console.error(`[API Error] ReqID: ${requestId} | Code: ${errorCode} | Status: ${statusCode} | ${err.message}`);
  if (process.env.NODE_ENV === 'development' && err.stack) {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: err.message || 'An unexpected error occurred.',
      ...(process.env.NODE_ENV === 'development' ? { stack: err.stack } : {})
    },
    requestId
  });
}

function notFoundHandler(req, res, next) {
  next(new AppError(`Resource not found: ${req.originalUrl}`, 404, 'NOT_FOUND'));
}

module.exports = {
  AppError,
  errorHandler,
  notFoundHandler
};
