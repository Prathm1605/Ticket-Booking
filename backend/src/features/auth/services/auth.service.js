import * as authRepo from '../repositories/auth.repository.js';
import { verifyPassword, hashRefreshToken, generateRandomToken } from '../../../utils/password.util.js';
import { generateAccessToken } from '../../../utils/jwt.util.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

/**
 * Service layer for Authentication & Authorization.
 * Handles core business logic entirely independent of HTTP.
 */

const REFRESH_TOKEN_DAYS = 7;

/**
 * Authenticates a user and returns their profile and tokens.
 */
export const loginUser = async (email, password) => {
  const user = await authRepo.findUserByEmail(email);

  if (!user) {
    throw new AppError('Invalid email or password', 401, ERROR_CODES.INVALID_CREDENTIALS);
  }

  // Verify password
  const isMatch = await verifyPassword(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401, ERROR_CODES.INVALID_CREDENTIALS);
  }

  if (!user.isActive) {
    throw new AppError('Account is disabled. Please contact support.', 403, ERROR_CODES.ACCOUNT_DISABLED);
  }
  if (!user.isVerified) {
    throw new AppError('Account is not verified. Please check your email.', 403, ERROR_CODES.ACCOUNT_NOT_VERIFIED);
  }
  if (user.deletedAt !== null) {
    throw new AppError('Account not found or deleted.', 401, ERROR_CODES.INVALID_CREDENTIALS);
  }

  // Generate tokens
  const payload = { userId: user.id, email: user.email, role: user.role };
  const accessToken = generateAccessToken(payload);
  
  const rawRefreshToken = generateRandomToken();
  const hashedRefreshToken = hashRefreshToken(rawRefreshToken);
  
  // Calculate expiration
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_DAYS);

  // Store hashed refresh token
  await authRepo.createRefreshToken(user.id, hashedRefreshToken, expiresAt);
  await authRepo.updateLastLogin(user.id);

  // Exclude sensitive fields from returned user object
  const safeUser = { ...user };
  delete safeUser.passwordHash;

  return {
    user: safeUser,
    accessToken,
    rawRefreshToken // Passed to controller to be set in cookie, not DB
  };
};

/**
 * Validates a refresh token and issues a new pair of tokens (Rotation).
 */
export const refreshUserToken = async (rawRefreshToken) => {
  if (!rawRefreshToken) {
    throw new AppError('No refresh token provided', 401, ERROR_CODES.TOKEN_MISSING);
  }

  const hashedToken = hashRefreshToken(rawRefreshToken);
  const tokenRecord = await authRepo.findRefreshToken(hashedToken);

  if (!tokenRecord) {
    throw new AppError('Invalid or revoked refresh token', 401, ERROR_CODES.TOKEN_REVOKED);
  }

  if (new Date() > tokenRecord.expiresAt) {
    await authRepo.deleteRefreshToken(hashedToken);
    throw new AppError('Refresh token has expired', 401, ERROR_CODES.TOKEN_EXPIRED);
  }

  const user = tokenRecord.user;

  // Account checks again
  if (!user.isActive) {
    throw new AppError('Account is disabled', 403, ERROR_CODES.ACCOUNT_DISABLED);
  }
  if (user.deletedAt !== null) {
    throw new AppError('Account is deleted', 403, ERROR_CODES.ACCOUNT_DISABLED);
  }

  // ROTATION: Delete the old token record
  await authRepo.deleteRefreshToken(hashedToken);

  // Generate new tokens
  const payload = { userId: user.id, email: user.email, role: user.role };
  const newAccessToken = generateAccessToken(payload);
  
  const newRawRefreshToken = generateRandomToken();
  const newHashedRefreshToken = hashRefreshToken(newRawRefreshToken);
  
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_DAYS);

  await authRepo.createRefreshToken(user.id, newHashedRefreshToken, expiresAt);

  return {
    accessToken: newAccessToken,
    rawRefreshToken: newRawRefreshToken
  };
};

/**
 * Logs out a user from the current device session.
 */
export const logoutUser = async (rawRefreshToken) => {
  if (!rawRefreshToken) return; // Nothing to revoke

  const hashedToken = hashRefreshToken(rawRefreshToken);
  await authRepo.deleteRefreshToken(hashedToken);
};

/**
 * Fetches the currently authenticated user's profile.
 */
export const getMyProfile = async (userId) => {
  const user = await authRepo.findUserById(userId);
  if (!user) {
    throw new AppError('User not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  const safeUser = { ...user };
  delete safeUser.passwordHash;
  return safeUser;
};
