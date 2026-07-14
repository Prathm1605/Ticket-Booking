import { config } from '../config/env';

/**
 * Development API Logger
 * Provides request/response logging only in development mode.
 * Never logs Authorization headers or sensitive tokens.
 */

class ApiLogger {
  /**
   * Safe headers extraction (strips Authorization)
   * @param {Object} headers 
   * @returns {Object} safe headers
   */
  static getSafeHeaders(headers) {
    if (!headers) return {};
    const safeHeaders = { ...headers };
    if (safeHeaders.Authorization) {
      safeHeaders.Authorization = '[REDACTED]';
    }
    if (safeHeaders.authorization) {
      safeHeaders.authorization = '[REDACTED]';
    }
    return safeHeaders;
  }

  /**
   * Logs an outgoing API request
   * @param {Object} request Axios request config
   */
  static logRequest(request) {
    if (!config.isDev) return;

    console.groupCollapsed(`🚀 [API Request] ${request.method?.toUpperCase()} ${request.url}`);
    console.log('URL:', request.url);
    console.log('Method:', request.method?.toUpperCase());
    console.log('Headers:', this.getSafeHeaders(request.headers));
    if (request.params) console.log('Params:', request.params);
    if (request.data) console.log('Body:', request.data);
    console.groupEnd();
  }

  /**
   * Logs a successful API response
   * @param {Object} response Axios response object
   */
  static logResponse(response) {
    if (!config.isDev) return;

    console.groupCollapsed(`✅ [API Response] ${response.config.method?.toUpperCase()} ${response.config.url} - Status ${response.status}`);
    console.log('Status:', response.status);
    console.log('Data:', response.data);
    console.groupEnd();
  }

  /**
   * Logs an API error
   * @param {Object} error Axios error object
   */
  static logError(error) {
    if (!config.isDev) return;

    const request = error.config;
    const response = error.response;

    console.groupCollapsed(`❌ [API Error] ${request?.method?.toUpperCase()} ${request?.url} - Status ${response?.status || 'Network Error'}`);
    console.log('Message:', error.message);
    if (response) {
      console.log('Status:', response.status);
      console.log('Response Data:', response.data);
    }
    console.groupEnd();
  }
}

export default ApiLogger;
