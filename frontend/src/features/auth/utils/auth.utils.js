import { ROLES } from '../constants/roles';
import { ROUTES } from '../../../shared/constants/routes';

/**
 * Authentication Utilities
 * Helper functions for formatting validation errors and standardizing auth flows.
 */

/**
 * Maps standard API error formats into React Hook Form errors
 * @param {Error} error - The standardized ApiError object
 * @param {Function} setError - React Hook Form setError function
 * @returns {string|null} A global form error message if no field-specific errors match
 */
export const formatValidationErrors = (error, setError) => {
  if (!error) return null;

  // Handle detailed field validation errors from backend
  if (error.data?.details && Array.isArray(error.data.details)) {
    error.data.details.forEach((err) => {
      if (err.field && err.message) {
        setError(err.field, {
          type: 'server',
          message: err.message,
        });
      }
    });
    // Return null since we handled specific fields
    return null; 
  }

  // Return the main error message as a global form error
  return error.message || 'An unexpected error occurred during authentication.';
};

/**
 * Calculates password strength score (0-4)
 * @param {string} password 
 * @returns {number} Score from 0 (weak) to 4 (strong)
 */
export const calculatePasswordStrength = (password) => {
  if (!password) return 0;
  
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  
  return score;
};

/**
 * Maps backend user response to a stable frontend model.
 * @param {Object} apiResponse The raw user data from backend
 * @returns {Object} Stable frontend user model
 */
export const mapCurrentUser = (apiResponse) => {
  if (!apiResponse) return null;

  return {
    id: apiResponse.id || apiResponse._id,
    email: apiResponse.email,
    firstName: apiResponse.firstName || '',
    lastName: apiResponse.lastName || '',
    fullName: `${apiResponse.firstName || ''} ${apiResponse.lastName || ''}`.trim(),
    role: apiResponse.role || ROLES.CUSTOMER,
    avatar: apiResponse.avatar || null,
    isVerified: !!apiResponse.isVerified,
    createdAt: apiResponse.createdAt,
  };
};

/**
 * Determines default redirect route based on user role.
 * @param {Object} user 
 * @returns {string} Route path
 */
export const getDefaultRedirect = (user) => {
  if (!user) return ROUTES.LOGIN;

  switch (user.role) {
    case ROLES.ADMIN:
      // return ROUTES.ADMIN_DASHBOARD; (For future module)
      return ROUTES.HOME;
    case ROLES.ORGANIZER:
      // return ROUTES.ORGANIZER_DASHBOARD; (For future module)
      return ROUTES.HOME;
    case ROLES.CUSTOMER:
      return ROUTES.HOME;
    default:
      return ROUTES.HOME;
  }
};
