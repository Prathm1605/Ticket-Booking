import { verifyAccessToken } from '../utils/jwt.util.js';
import { ERROR_CODES } from '../constants/error.constants.js';
import AppError from '../utils/AppError.js';

/**
 * Middleware to verify Access Token in the Authorization header.
 * Attaches the decoded user payload to req.user.
 */
export const requireAuth = (req, res, next) => {
  try {
    let token;
    
    // Check header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new AppError('Access denied. No token provided.', 401, ERROR_CODES.TOKEN_MISSING);
    }

    // Verify token
    const decoded = verifyAccessToken(token);
    
    // Attach to request
    req.user = decoded;
    next();
  } catch (error) {
    // Handle specific JWT errors
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Token has expired.', 401, ERROR_CODES.TOKEN_EXPIRED));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new AppError('Invalid token.', 401, ERROR_CODES.TOKEN_INVALID));
    }
    
    next(error);
  }
};
