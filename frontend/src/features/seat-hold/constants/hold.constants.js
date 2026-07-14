export const HOLD_STATUS = {
  ACTIVE: 'ACTIVE',
  EXPIRED: 'EXPIRED',
  RELEASED: 'RELEASED',
  CONVERTED: 'CONVERTED', // Became a booking
  FAILED: 'FAILED',       // E.g., partial hold failure where everything failed
};

export const HOLD_TIMEOUT_MS = 10 * 60 * 1000; // 10 minutes default
