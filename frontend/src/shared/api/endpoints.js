/**
 * API Endpoints Registry
 * Centralizes all backend endpoint strings.
 * Feature modules must consume these constants instead of hardcoding URL strings.
 */

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  CUSTOMERS: {
    REGISTER: '/customers/register',
    VERIFY_EMAIL: '/customers/verify-email',
    RESEND_VERIFICATION: '/customers/resend-verification',
    PROFILE: '/customers/profile',
  },
  ORGANIZER_DASHBOARD: {
    OVERVIEW: '/dashboard/organizer',
    REVENUE_REPORT: '/reports/revenue',
    BOOKING_REPORT: '/reports/bookings',
    EVENT_REPORT: '/reports/events',
  },
  ADMIN_DASHBOARD: {
    OVERVIEW: '/dashboard/admin',
    REVENUE_REPORT: '/reports/revenue',
    BOOKING_REPORT: '/reports/bookings',
    EVENT_REPORT: '/reports/events',
  },
  ADMIN_USERS: {
    LIST: '/admin/users',
    DETAILS: (id) => `/admin/users/${id}`,
    STATUS: (id) => `/admin/users/${id}/status`,
    DELETE: (id) => `/admin/users/${id}`,
  },
  ADMIN_ORGANIZERS: {
    LIST: '/admin/organizers',
    DETAILS: (id) => `/admin/organizers/${id}`,
    STATUS: (id) => `/admin/organizers/${id}/status`,
    DELETE: (id) => `/admin/organizers/${id}`,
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
