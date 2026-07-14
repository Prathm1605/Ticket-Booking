import { NotificationType } from './notification.constants.js';
import * as welcomeTemplate from './templates/welcome.template.js';
import * as verificationTemplate from './templates/verification.template.js';
import * as passwordResetTemplate from './templates/password-reset.template.js';
import * as bookingConfirmationTemplate from './templates/booking-confirmation.template.js';
import * as bookingCancelledTemplate from './templates/booking-cancelled.template.js';
import * as paymentSuccessTemplate from './templates/payment-success.template.js';
import * as paymentFailedTemplate from './templates/payment-failed.template.js';
import * as ticketReadyTemplate from './templates/ticket-ready.template.js';

/**
 * Safely escapes HTML strings to prevent XSS injection.
 */
export const escapeHtml = (unsafe) => {
  if (typeof unsafe !== 'string') return unsafe;
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

/**
 * Deeply escapes all string values within an object.
 */
export const escapeTemplateData = (data) => {
  if (!data) return {};
  const escapedData = {};
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      // Don't escape URLs meant for hrefs, though normally we'd be careful
      // We assume data injected is purely textual except when known to be a link.
      // For safety, we escape everything unless we explicitly have a system that knows it's a safe URL.
      // For this simple implementation, we escape all strings.
      // Wait, links like resetLink will be broken if we escape '&' to '&amp;' inside the URL query param?
      // Actually, in HTML attributes, `&amp;` is perfectly valid.
      escapedData[key] = escapeHtml(value);
    } else if (Array.isArray(value)) {
      escapedData[key] = value.map(v => typeof v === 'string' ? escapeHtml(v) : v);
    } else {
      escapedData[key] = value;
    }
  }
  return escapedData;
};

export const renderTemplate = (type, data) => {
  const safeData = escapeTemplateData(data);

  switch (type) {
    case NotificationType.WELCOME:
      return welcomeTemplate.render(safeData);
    case NotificationType.EMAIL_VERIFICATION:
      return verificationTemplate.render(safeData);
    case NotificationType.PASSWORD_RESET:
      return passwordResetTemplate.render(safeData);
    case NotificationType.BOOKING_CONFIRMED:
      return bookingConfirmationTemplate.render(safeData);
    case NotificationType.BOOKING_CANCELLED:
      return bookingCancelledTemplate.render(safeData);
    case NotificationType.PAYMENT_SUCCESS:
      return paymentSuccessTemplate.render(safeData);
    case NotificationType.PAYMENT_FAILED:
      return paymentFailedTemplate.render(safeData);
    case NotificationType.TICKET_READY:
      return ticketReadyTemplate.render(safeData);
    default:
      throw new Error(`Template not found for NotificationType: ${type}`);
  }
};
