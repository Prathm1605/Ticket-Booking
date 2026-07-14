/**
 * API Errors
 * Standardizes backend error structures into unified objects.
 */

export class ApiError extends Error {
  /**
   * @param {string} message - Error message
   * @param {number} status - HTTP status code
   * @param {Object} data - Additional error data/payload
   */
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Normalizes an Axios error into a standard ApiError.
 * @param {Object} error - The Axios error object
 * @returns {ApiError} Normalized API error
 */
export const normalizeApiError = (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const status = error.response.status;
    const data = error.response.data;
    
    // Backend standard format: { success: false, error: "message", details: {} }
    const message = data?.error || data?.message || error.message || 'An unexpected error occurred';
    
    return new ApiError(message, status, data);
  } else if (error.request) {
    // The request was made but no response was received
    if (error.code === 'ECONNABORTED') {
      return new ApiError('Request timed out. Please try again.', 408);
    }
    return new ApiError('Network Error. Please check your connection.', 0);
  } else {
    // Something happened in setting up the request that triggered an Error
    return new ApiError(error.message || 'An unknown error occurred', 500);
  }
};
