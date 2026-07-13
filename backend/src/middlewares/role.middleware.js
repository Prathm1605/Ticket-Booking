import { ERROR_CODES } from '../constants/error.constants.js';
import AppError from '../utils/AppError.js';

/**
 * Middleware factory to enforce Role-Based Access Control (RBAC).
 * Must be used AFTER requireAuth middleware.
 * @param {...string} allowedRoles - List of roles permitted to access the route
 */
export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return next(new AppError('User role not found.', 403, ERROR_CODES.FORBIDDEN_ACCESS));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          'You do not have permission to perform this action.',
          403,
          ERROR_CODES.FORBIDDEN_ACCESS
        )
      );
    }

    next();
  };
};
