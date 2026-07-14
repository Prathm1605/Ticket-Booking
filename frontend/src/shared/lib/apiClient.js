import axios from 'axios';
import { config } from '../config/env';
import { DEFAULT_HEADERS, TIMEOUTS } from '../api/api.constants';

import { requestInterceptor, requestErrorInterceptor } from './interceptors/request.interceptor';
import { responseInterceptor, responseErrorInterceptor } from './interceptors/response.interceptor';

/**
 * Global API Client Configuration
 * Base Axios instance consumed by the entire application.
 */

const apiClient = axios.create({
  baseURL: config.apiUrl,
  timeout: config.apiTimeout || TIMEOUTS.DEFAULT,
  headers: DEFAULT_HEADERS,
  // This allows axios to send cookies (like refresh tokens) in cross-origin requests
  withCredentials: true, 
});

// Attach Interceptors
apiClient.interceptors.request.use(requestInterceptor, requestErrorInterceptor);
apiClient.interceptors.response.use(responseInterceptor, responseErrorInterceptor);

export default apiClient;
