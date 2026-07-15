/**
 * Centralized application routing constants.
 * Use these constants instead of hardcoded strings throughout the application.
 */
export const ROUTES = {
  // Public Routes
  HOME: '/',
  EVENTS: '/events',
  EVENT_DETAILS: (id) => `/events/${id}`,

  // Auth Routes
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFY_EMAIL: '/verify-email',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Customer Portal
  CUSTOMER: {
    DASHBOARD: '/customer',
    BOOKINGS: '/customer/bookings',
    TICKETS: '/customer/tickets',
    PROFILE: '/customer/profile',
  },

  // Organizer Portal
  ORGANIZER: {
    DASHBOARD: '/organizer',
    EVENTS: '/organizer/events',
    SHOWS: '/organizer/shows',
    VENUES: '/organizer/venues',
    PRICING: '/organizer/pricing',
    REPORTS: '/organizer/reports',
  },

  // Admin Portal
  ADMIN: {
    DASHBOARD: '/admin',
    USERS: '/admin/users',
    REPORTS: '/admin/reports',
    TICKET_VALIDATION: '/admin/ticket-validation',
  },

  // Errors & Fallbacks
  UNAUTHORIZED: '/unauthorized', // 403
  NOT_FOUND: '/not-found',       // 404
  SERVER_ERROR: '/server-error', // 500
  MAINTENANCE: '/maintenance',
  OFFLINE: '/offline',
};
