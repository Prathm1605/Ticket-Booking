import * as passwordService from '../services/password.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    await passwordService.requestPasswordReset(email);
    // Generic response to prevent enumeration
    sendSuccess(res, 200, { message: 'If an account with that email exists, a password reset link has been sent.' });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    await passwordService.resetPassword(token, newPassword);
    
    // Clear the refresh token cookie just in case
    res.clearCookie('refreshToken');

    sendSuccess(res, 200, { message: 'Password has been successfully reset. Please log in with your new password.' });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    await passwordService.changePassword(req.user.userId, currentPassword, newPassword);

    // Clear the refresh token cookie 
    res.clearCookie('refreshToken');

    sendSuccess(res, 200, { message: 'Password changed successfully. All other sessions have been logged out. Please log in again.' });
  } catch (error) {
    next(error);
  }
};
