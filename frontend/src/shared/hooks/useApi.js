import { useCallback } from 'react';
import apiClient from '../lib/apiClient';
import { unwrapResponse } from '../api/api.utils';

/**
 * Generic API Hook
 * A wrapper around apiClient to simplify network requests within components.
 * Automatically unwraps responses.
 * 
 * @returns {Object} Methods for HTTP requests
 */
export const useApi = () => {
  const get = useCallback(async (url, config = {}) => {
    const response = await apiClient.get(url, config);
    return unwrapResponse(response);
  }, []);

  const post = useCallback(async (url, data, config = {}) => {
    const response = await apiClient.post(url, data, config);
    return unwrapResponse(response);
  }, []);

  const put = useCallback(async (url, data, config = {}) => {
    const response = await apiClient.put(url, data, config);
    return unwrapResponse(response);
  }, []);

  const patch = useCallback(async (url, data, config = {}) => {
    const response = await apiClient.patch(url, data, config);
    return unwrapResponse(response);
  }, []);

  const del = useCallback(async (url, config = {}) => {
    const response = await apiClient.delete(url, config);
    return unwrapResponse(response);
  }, []);

  return { get, post, put, patch, del };
};
