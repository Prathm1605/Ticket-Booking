import axios from 'axios';
import ApiLogger from '../logger';
import { normalizeApiError } from '../../api/api.errors';
import { ENDPOINTS } from '../../api/endpoints';
import { AUTH_EVENTS } from '../../../features/auth/constants/auth-events';

// Flag to prevent multiple refresh calls simultaneously
let isRefreshing = false;
let failedQueue = [];

/**
 * Process the queued requests after token refresh
 */
const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

/**
 * Response Interceptor
 * Handles successful responses, unwraps data, and attempts silent token refreshes on 401s.
 */
export const responseInterceptor = (response) => {
  ApiLogger.logResponse(response);
  return response;
};

/**
 * Response Error Interceptor
 * Handles 401 refresh loops, normalizes errors.
 */
export const responseErrorInterceptor = async (error) => {
  ApiLogger.logError(error);

  const originalRequest = error.config;

  // If error is 401 and we haven't already retried this request
  if (error.response?.status === 401 && !originalRequest._retry) {
    // Avoid refresh loops on the refresh endpoint or login endpoint itself
    if (originalRequest.url.includes(ENDPOINTS.AUTH.REFRESH) || 
        originalRequest.url.includes(ENDPOINTS.AUTH.LOGIN)) {
      return Promise.reject(normalizeApiError(error));
    }

    if (isRefreshing) {
      // If a refresh is already in progress, queue the request
      return new Promise(function(resolve, reject) {
        failedQueue.push({ resolve, reject });
      }).then(token => {
        originalRequest.headers['Authorization'] = 'Bearer ' + token;
        return axios(originalRequest);
      }).catch(err => {
        return Promise.reject(err);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // TODO: Implement actual refresh token call
      // const response = await axios.post(config.apiUrl + ENDPOINTS.AUTH.REFRESH, {}, { withCredentials: true });
      // const newAccessToken = response.data.data.accessToken;
      // localStorage.setItem('access_token', newAccessToken);
      
      const newAccessToken = 'mock_new_token_for_now'; 
      
      // Update the queue
      processQueue(null, newAccessToken);
      
      // Update original request with new token
      originalRequest.headers['Authorization'] = 'Bearer ' + newAccessToken;
      
      return axios(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      // Clean up token on fail
      localStorage.removeItem('access_token');
      // Dispatch event for SessionExpiredHandler
      window.dispatchEvent(new Event(AUTH_EVENTS.SESSION_EXPIRED));
      // Redirect handled by router or auth context later
      return Promise.reject(normalizeApiError(refreshError));
    } finally {
      isRefreshing = false;
    }
  }

  // Normalize all other errors
  return Promise.reject(normalizeApiError(error));
};
