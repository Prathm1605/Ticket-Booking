/**
 * Authentication Lifecycle Events
 * Used for logging, analytics, and centralized event handling.
 */

export const AUTH_EVENTS = {
  LOGIN: 'auth:login',
  LOGOUT: 'auth:logout',
  SESSION_RESTORED: 'auth:session_restored',
  SESSION_EXPIRED: 'auth:session_expired',
};
