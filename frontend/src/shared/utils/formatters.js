/**
 * Shared generic formatters
 */

/**
 * Format currency amount
 * @param {number} amount 
 * @param {string} currencyCode 
 * @param {string} locale 
 */
export const formatCurrency = (amount, currencyCode = 'USD', locale = 'en-US') => {
  if (amount == null) return '';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format duration in minutes to human readable string (e.g. 2h 30m)
 * @param {number} durationInMinutes 
 */
export const formatDuration = (durationInMinutes) => {
  if (!durationInMinutes) return '';
  const hours = Math.floor(durationInMinutes / 60);
  const minutes = durationInMinutes % 60;
  
  if (hours > 0 && minutes > 0) {
    return `${hours}h ${minutes}m`;
  } else if (hours > 0) {
    return `${hours}h`;
  }
  return `${minutes}m`;
};

/**
 * Format date to standard format
 * @param {string|Date} date 
 */
export const formatDate = (date, options = {}) => {
  if (!date) return '';
  const defaultOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Intl.DateTimeFormat('en-US', { ...defaultOptions, ...options }).format(new Date(date));
};

/**
 * Format time to standard format
 * @param {string|Date} date 
 */
export const formatTime = (date, options = {}) => {
  if (!date) return '';
  const defaultOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
  return new Intl.DateTimeFormat('en-US', { ...defaultOptions, ...options }).format(new Date(date));
};
