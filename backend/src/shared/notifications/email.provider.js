import logger from '../../config/logger.config.js';

/**
 * Send an email using the configured provider.
 * Currently uses a Console Mock. Future: Nodemailer, SendGrid, etc.
 * 
 * @param {Object} options
 * @param {string} options.to - Recipient email address
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML content
 * @param {string} options.text - Fallback text content
 */
export const sendEmail = async ({ to, subject, html, text }) => {
  const provider = process.env.EMAIL_PROVIDER || 'mock';

  if (provider === 'mock') {
    logger.info(`[EMAIL MOCK] Sending email to: ${to}`);
    logger.info(`[EMAIL MOCK] Subject: ${subject}`);
    logger.debug(`[EMAIL MOCK] Payload sizes - HTML: ${html?.length || 0} chars, Text: ${text?.length || 0} chars`);
    // We intentionally do not log HTML or Text bodies to prevent leaking sensitive tokens/data into logs.
    logger.info(`[EMAIL MOCK] Email dispatched successfully.`);
    return true;
  }

  // Future implementations will be placed here (e.g., SendGrid, AWS SES)
  throw new Error(`Email provider ${provider} is not implemented`);
};
