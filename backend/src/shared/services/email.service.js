import logger from '../../config/logger.config.js';

/**
 * Shared service abstraction for handling email dispatches.
 * Currently logs to console. In the future, this will enqueue a job in BullMQ.
 */

export const sendOrganizerActivationEmail = async (email, name, activationToken) => {
  const activationLink = `${process.env.CLIENT_URL || 'http://localhost:3000'}/activate?token=${activationToken}`;
  
  logger.info(`[EMAIL MOCK] To: ${email}`);
  logger.info(`[EMAIL MOCK] Subject: Welcome ${name}! Activate your Organizer Account`);
  logger.info(`[EMAIL MOCK] Body: Please click the link to set your password and activate your account: ${activationLink}`);
};

export const sendCustomerVerificationEmail = async (email, name, verificationToken) => {
  const verificationLink = `${process.env.CLIENT_URL || 'http://localhost:3000'}/verify-email?token=${verificationToken}`;
  
  logger.info(`[EMAIL MOCK] To: ${email}`);
  logger.info(`[EMAIL MOCK] Subject: ${name}, Verify your TicketBooking Account`);
  logger.info(`[EMAIL MOCK] Body: Please click the link to verify your email address: ${verificationLink}`);
};
