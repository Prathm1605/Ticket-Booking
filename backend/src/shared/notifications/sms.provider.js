import logger from '../../config/logger.config.js';

/**
 * Send an SMS using the configured provider.
 * Currently uses a Console Mock. Future: Twilio, MSG91, AWS SNS.
 * 
 * @param {Object} options
 * @param {string} options.phone - Recipient phone number
 * @param {string} options.message - SMS content
 */
export const sendSMS = async ({ phone, message }) => {
  const isEnabled = process.env.SMS_ENABLED === 'true';
  if (!isEnabled) {
    logger.info(`[SMS MOCK] SMS delivery is disabled. Skipping message to ${phone}`);
    return false;
  }

  const provider = process.env.SMS_PROVIDER || 'mock';

  if (provider === 'mock') {
    logger.info(`[SMS MOCK] Sending SMS to: ${phone}`);
    logger.debug(`[SMS MOCK] Message size: ${message?.length || 0} chars`);
    // We intentionally do not log full SMS bodies to prevent leaking sensitive data into logs.
    logger.info(`[SMS MOCK] SMS dispatched successfully.`);
    return true;
  }

  // Future implementations will be placed here (e.g., Twilio, SNS)
  throw new Error(`SMS provider ${provider} is not implemented`);
};
