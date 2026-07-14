/**
 * Authentication Constants
 * Centralizes all auth-related strings, messages, and settings.
 */

export const AUTH_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  LOGIN_ERROR: 'Invalid email or password.',
  FORGOT_PASSWORD_SUCCESS: 'If an account exists with this email, a reset link will be sent.',
  RESET_PASSWORD_SUCCESS: 'Password has been successfully reset. Please log in.',
  SESSION_EXPIRED: 'Your session has expired. Please log in again.',
  LOGOUT_SUCCESS: 'Successfully logged out.',
};

export const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 8,
  MAX_LENGTH: 64,
  REGEX: {
    UPPERCASE: /[A-Z]/,
    LOWERCASE: /[a-z]/,
    NUMBER: /[0-9]/,
    SPECIAL_CHAR: /[^A-Za-z0-9]/,
  },
  MESSAGES: {
    MIN_LENGTH: 'Password must be at least 8 characters',
    UPPERCASE: 'Password must contain at least one uppercase letter',
    LOWERCASE: 'Password must contain at least one lowercase letter',
    NUMBER: 'Password must contain at least one number',
    SPECIAL_CHAR: 'Password must contain at least one special character',
    MATCH: 'Passwords do not match',
  }
};

export const AUTH_STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REMEMBER_ME: 'remember_me_email',
};
