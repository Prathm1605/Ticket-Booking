/**
 * Timer utilities to decouple time calculations from UI components.
 */

/**
 * Calculates remaining time in milliseconds.
 * @param {Date|string|number} expiresAt - The expiration timestamp
 * @returns {number} Remaining milliseconds (min 0)
 */
export const calculateRemainingTime = (expiresAt) => {
  if (!expiresAt) return 0;
  const targetTime = new Date(expiresAt).getTime();
  const now = Date.now();
  const remaining = targetTime - now;
  return Math.max(0, remaining);
};

/**
 * Formats milliseconds into MM:SS format.
 * @param {number} ms - Milliseconds
 * @returns {string} Formatted string "MM:SS"
 */
export const formatRemainingTime = (ms) => {
  if (ms <= 0) return '00:00';
  
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

/**
 * Checks if the timer is expiring soon (e.g. less than 60 seconds).
 * @param {number} ms - Remaining milliseconds
 * @param {number} thresholdMs - Threshold (default 60s)
 * @returns {boolean} True if expiring soon
 */
export const isExpiringSoon = (ms, thresholdMs = 60000) => {
  return ms > 0 && ms <= thresholdMs;
};
