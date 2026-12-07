'use strict';

class ApiError extends Error {
  constructor(status, code, message, field = null) {
    super(message);
    this.status = status;
    this.code = code;
    this.field = field;
  }
}

const badRequest = (message = 'Malformed request.', field = null) =>
  new ApiError(400, 'BAD_REQUEST', message, field);
const unauthorized = (message = 'Authentication is required.') =>
  new ApiError(401, 'UNAUTHORIZED', message);
const forbidden = (message = 'You do not have access to this resource.') =>
  new ApiError(403, 'FORBIDDEN', message);
const notFound = (resource = 'Resource') =>
  new ApiError(404, 'NOT_FOUND', `No such ${resource}.`);
const conflict = (message = 'This resource already exists.', field = null) =>
  new ApiError(409, 'CONFLICT', message, field);
const validation = (message, field = null) =>
  new ApiError(422, 'VALIDATION_ERROR', message, field);

const asyncRoute = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

function errorHandler(error, _req, res, _next) {
  if (error instanceof ApiError) {
    return res.status(error.status).json({
      error: { code: error.code, message: error.message, field: error.field }
    });
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({
      error: { code: 'MALFORMED_JSON', message: 'Request body is not valid JSON.', field: null }
    });
  }

  // SQLite unique constraint / PostgreSQL unique violation.
  if (error.code === 'SQLITE_CONSTRAINT_UNIQUE' || error.code === '23505') {
    return res.status(409).json({
      error: { code: 'CONFLICT', message: 'This value is already in use.', field: null }
    });
  }

  if (error.name === 'MulterError') {
    const status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    return res.status(status).json({
      error: { code: error.code, message: error.message, field: 'file' }
    });
  }

  console.error('[unibuddy:error]', error);
  return res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong on the server.', field: null }
  });
}

module.exports = {
  ApiError,
  asyncRoute,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  validation,
  errorHandler
};
