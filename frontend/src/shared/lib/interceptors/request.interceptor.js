import ApiLogger from '../logger';

/**
 * Request Interceptor
 * Injects access tokens and logs outgoing requests in development.
 */
export const requestInterceptor = (config) => {
  // TODO: Read token from localStorage/Zustand when Auth Module is built
  const accessToken = localStorage.getItem('access_token');
  
  if (accessToken && config.headers) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  // Log request in dev
  ApiLogger.logRequest(config);

  return config;
};

/**
 * Request Error Interceptor
 */
export const requestErrorInterceptor = (error) => {
  ApiLogger.logError(error);
  return Promise.reject(error);
};
