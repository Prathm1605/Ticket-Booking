/**
 * Formats standard success API responses.
 * @param {Response} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {Object} data - The payload to return
 */
export const sendSuccess = (res, statusCode, data) => {
  res.status(statusCode).json({
    success: true,
    data
  });
};

/**
 * Formats standard error API responses.
 * @param {Response} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} code - Standard error code
 * @param {string} message - Human readable error message
 */
export const sendError = (res, statusCode, code, message) => {
  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message
    }
  });
};
