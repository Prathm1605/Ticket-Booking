import logger from '../../config/logger.config.js';
import * as emailProvider from './email.provider.js';
import * as smsProvider from './sms.provider.js';
import { renderTemplate } from './template.service.js';

// Idempotency Tracking Mock (In-memory for now, could be backed by Redis in production)
// For demonstration, we'll use a simple set to prevent duplicate sends within a short window.
const idempotencyCache = new Set();

/**
 * Universal notification dispatcher.
 * Safely swallows provider errors to ensure core business flows are not blocked.
 * 
 * @param {string} notificationType - e.g. 'BOOKING_CONFIRMED'
 * @param {string[]} channels - ['EMAIL', 'SMS']
 * @param {Object} payload - Data for the template engine
 * @param {string} payload.email - Recipient email (if EMAIL channel)
 * @param {string} payload.phone - Recipient phone (if SMS channel)
 * @param {string} [idempotencyKey] - Unique key to prevent duplicate notifications
 */
export const sendNotification = async (notificationType, channels, payload, idempotencyKey = null) => {
  const startTime = Date.now();

  if (idempotencyKey) {
    if (idempotencyCache.has(idempotencyKey)) {
      logger.info('Duplicate notification suppressed by idempotency rule', { notificationType, idempotencyKey });
      return;
    }
    idempotencyCache.add(idempotencyKey);
    // Cleanup simple cache after an hour
    globalThis.setTimeout(() => idempotencyCache.delete(idempotencyKey), 3600000);
  }

  try {
    const rendered = renderTemplate(notificationType, payload);

    for (const channel of channels) {
      try {
        if (channel === 'EMAIL' && payload.email) {
          await emailProvider.sendEmail({
            to: payload.email,
            subject: rendered.subject,
            html: rendered.html,
            text: rendered.text
          });
          
          logger.info('EMAIL_SENT', {
            notificationType,
            provider: process.env.EMAIL_PROVIDER || 'mock',
            recipient: payload.email,
            deliveryStatus: 'SUCCESS',
            executionTimeMs: Date.now() - startTime
          });
        } 
        
        if (channel === 'SMS' && payload.phone) {
          await smsProvider.sendSMS({
            phone: payload.phone,
            message: rendered.text
          });
          
          logger.info('SMS_SENT', {
            notificationType,
            provider: process.env.SMS_PROVIDER || 'mock',
            recipient: payload.phone,
            deliveryStatus: 'SUCCESS',
            executionTimeMs: Date.now() - startTime
          });
        }
      } catch (err) {
        logger.error(`${channel}_FAILED`, {
          notificationType,
          provider: channel === 'EMAIL' ? (process.env.EMAIL_PROVIDER || 'mock') : (process.env.SMS_PROVIDER || 'mock'),
          recipient: channel === 'EMAIL' ? payload.email : payload.phone,
          deliveryStatus: 'FAILED',
          error: err.message,
          executionTimeMs: Date.now() - startTime
        });
      }
    }
  } catch (err) {
    // Template rendering failed or some outer structural error
    logger.error('NOTIFICATION_RENDER_FAILED', {
      notificationType,
      error: err.message,
      executionTimeMs: Date.now() - startTime
    });
  }
};
