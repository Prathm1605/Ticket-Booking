import { NotificationType } from '../notifications/notification.constants.js';
import { sendNotification } from '../notifications/notification.service.js';

/**
 * Shared service abstraction for handling email dispatches.
 * This file has been refactored to act as a backward-compatibility wrapper
 * that delegates to the centralized Notification Framework (Module 26).
 */

export const sendOrganizerActivationEmail = async (email, name, activationToken) => {
  const activationLink = `${process.env.CLIENT_URL || 'http://localhost:3000'}/activate?token=${activationToken}`;
  
  await sendNotification(NotificationType.WELCOME, ['EMAIL'], {
    email,
    name,
    activationLink
  });
};

export const sendCustomerVerificationEmail = async (email, name, verificationToken) => {
  const verificationLink = `${process.env.CLIENT_URL || 'http://localhost:3000'}/verify-email?token=${verificationToken}`;
  
  await sendNotification(NotificationType.EMAIL_VERIFICATION, ['EMAIL'], {
    email,
    name,
    verificationLink
  });
};

export const sendPasswordResetEmail = async (email, resetToken) => {
  const resetLink = `${process.env.CLIENT_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
  
  await sendNotification(NotificationType.PASSWORD_RESET, ['EMAIL'], {
    email,
    resetLink
  });
};
