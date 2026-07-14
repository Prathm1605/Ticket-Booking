import { AUTH_STORAGE_KEYS } from '../constants/auth.constants';

/**
 * Authentication Storage Utilities
 * Centralizes saving and retrieving tokens and session metadata.
 */

export const getAccessToken = () => {
  return localStorage.getItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
};

export const setAccessToken = (token) => {
  if (token) {
    localStorage.setItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN, token);
  }
};

export const removeAccessToken = () => {
  localStorage.removeItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
};

export const clearAuthStorage = () => {
  removeAccessToken();
  // Don't clear REMEMBER_ME as it's a persistent preference
};
