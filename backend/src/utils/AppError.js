/**
 * Custom application error class to encapsulate HTTP status and standard error codes.
 */
export default class AppError extends Error {
  /**
   * @param {string} message - Human-readable error message
   * @param {number} statusCode - HTTP status code
   * @param {string} code - Standardized error code from ERROR_CODES
   */
  constructor(message, statusCode, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Identifies known, handled application errors

    Error.captureStackTrace(this, this.constructor);
  }
}
