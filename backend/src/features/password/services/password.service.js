import * as passwordRepo from '../repositories/password.repository.js';
import * as authRepo from '../../auth/repositories/auth.repository.js';
import * as emailService from '../../../shared/services/email.service.js';
import { hashPassword, verifyPassword } from '../../../utils/password.util.js';
import { generatePasswordResetToken, verifyPasswordResetToken } from '../../../utils/jwt.util.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import logger from '../../../config/logger.config.js';

export const requestPasswordReset = async (email) => {
  const user = await passwordRepo.findActiveUserByEmail(email);

  if (!user) {
    // Silently succeed to prevent email enumeration
    return;
  }

  // Create a snapshot of the current hash to make token single-use
  const hashSnapshot = user.passwordHash.substring(0, 10);

  const resetToken = generatePasswordResetToken({
    userId: user.id,
    email: user.email,
    hashSnapshot
  });

  await emailService.sendPasswordResetEmail(user.email, resetToken);

  logger.info(`[AUDIT] PASSWORD_RESET_REQUESTED - User: ${user.id}`);
};

export const resetPassword = async (token, newPassword) => {
  let decoded;
  try {
    decoded = verifyPasswordResetToken(token);
  } catch {
    throw new AppError('Invalid or expired reset token', 401, ERROR_CODES.TOKEN_EXPIRED);
  }

  const user = await passwordRepo.findUserById(decoded.userId);
  
  if (!user) {
    throw new AppError('User not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  // Single-use enforcement: if the DB hash doesn't match the snapshot, the token was already used or password changed
  const currentSnapshot = user.passwordHash.substring(0, 10);
  if (currentSnapshot !== decoded.hashSnapshot) {
    throw new AppError('Token has already been used or is invalid', 401, ERROR_CODES.TOKEN_USED_OR_INVALID);
  }

  // Prevent reusing the exact same password
  const isSamePassword = await verifyPassword(newPassword, user.passwordHash);
  if (isSamePassword) {
    throw new AppError('New password cannot be the same as the current password', 400, ERROR_CODES.SAME_PASSWORD_ERROR);
  }

  const newHash = await hashPassword(newPassword);
  await passwordRepo.updateUserPassword(user.id, newHash);

  // Revoke all existing sessions
  await authRepo.deleteAllRefreshTokens(user.id);

  logger.info(`[AUDIT] PASSWORD_RESET_COMPLETED - User: ${user.id}`);
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await passwordRepo.findUserById(userId);
  
  if (!user) {
    throw new AppError('User not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  const isMatch = await verifyPassword(currentPassword, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid current password', 401, ERROR_CODES.INVALID_CREDENTIALS);
  }

  const isSamePassword = await verifyPassword(newPassword, user.passwordHash);
  if (isSamePassword) {
    throw new AppError('New password cannot be the same as the current password', 400, ERROR_CODES.SAME_PASSWORD_ERROR);
  }

  const newHash = await hashPassword(newPassword);
  await passwordRepo.updateUserPassword(user.id, newHash);

  // Revoke all existing sessions
  await authRepo.deleteAllRefreshTokens(user.id);

  logger.info(`[AUDIT] PASSWORD_CHANGED - User: ${user.id}`);
};
