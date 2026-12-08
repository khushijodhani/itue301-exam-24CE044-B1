function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, req, res, _next) {
  console.error('[ERROR]', err.name || 'Error', err.message);

  // Mongoose ValidationError -> 400
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', ') || 'Validation failed.',
    });
  }

  // MongoDB duplicate key error (E11000) -> 409
  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyPattern || err.keyValue || {})[0];
    const message = duplicateField
      ? `Duplicate value for ${duplicateField}: already exists.`
      : 'Resource already exists.';
    return res.status(409).json({
      success: false,
      message,
    });
  }

  // Mongoose CastError (e.g. malformed ObjectId) -> 400
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path || 'identifier'} format.`,
    });
  }

  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500
      ? 'Internal server error.'
      : err.message || 'Request failed.';

  return res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = { notFoundHandler, errorHandler };
