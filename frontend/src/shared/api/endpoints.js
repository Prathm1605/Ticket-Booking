/**
 * API Endpoints Registry
 * Centralizes all backend endpoint strings.
 * Feature modules must consume these constants instead of hardcoding URL strings.
 */

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  DISCOVERY: {
    EVENTS: '/discovery/events',
    FEATURED_EVENTS: '/discovery/events/featured',
    EVENT_DETAILS: (id) => `/discovery/events/${id}`,
    SHOWS_BY_EVENT: (eventId) => `/events/${eventId}/shows`,
    SHOW_SEATS: (showId) => `/shows/${showId}/seats`,
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
  },
  EVENTS: {
    LIST: '/events',
    DETAILS: (id) => `/events/${id}`,
    CREATE: '/events',
    UPDATE: (id) => `/events/${id}`,
    DELETE: (id) => `/events/${id}`,
  },
  SHOWS: {
    LIST: '/shows',
    DETAILS: (id) => `/shows/${id}`,
    CREATE: '/shows',
  },
  VENUES: {
    LIST: '/venues',
    DETAILS: (id) => `/venues/${id}`,
  },
  BOOKINGS: {
    HOLD: '/booking/hold',
    LIST: '/bookings',
    DETAILS: (id) => `/bookings/${id}`,
    CREATE: '/bookings',
    CANCEL: (id) => `/bookings/${id}/cancel`,
  },
  PAYMENTS: {
    INITIATE: '/payments/initiate',
    WEBHOOK: '/payments/webhook',
  },
  TICKETS: {
    LIST: '/tickets',
    VALIDATE: '/tickets/validate',
    DETAILS: (id) => `/tickets/${id}`,
  },
  CALENDAR: {
    GOOGLE: (bookingId) => `/bookings/${bookingId}/calendar/google`,
    ICS: (bookingId) => `/bookings/${bookingId}/calendar/ics`,
  }
};
