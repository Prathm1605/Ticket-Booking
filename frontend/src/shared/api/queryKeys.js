/**
 * Query Keys Registry
 * Centralizes all React Query cache keys.
 * Feature modules must consume these constants instead of hardcoding query keys.
 */

export const QUERY_KEYS = {
  AUTH: {
    ME: 'auth_me',
  },
  CUSTOMER: {
    PROFILE: 'customer_profile',
    VERIFY_EMAIL: 'customer_verify_email',
  },
  ORGANIZER_DASHBOARD: 'organizer_dashboard',
  ADMIN_DASHBOARD: 'admin_dashboard',
  REVENUE_REPORT: 'revenue_report',
  BOOKING_REPORT: 'booking_report',
  ADMIN_USERS: {
    LIST: (filters) => ['admin_users', 'list', filters],
    DETAILS: (id) => ['admin_users', 'details', id],
  },
  ADMIN_ORGANIZERS: {
    LIST: (filters) => ['admin_organizers', 'list', filters],
    DETAILS: (id) => ['admin_organizers', 'details', id],
  },
  USERS: {
    PROFILE: 'users_profile',
    LIST: 'users_list',
  },
  DISCOVERY: {
    EVENTS: 'discovery_events',
    FEATURED: 'discovery_featured',
    EVENT_DETAILS: (id) => ['discovery_event_details', id],
    SHOWS_BY_EVENT: (eventId) => ['discovery_shows_by_event', eventId],
    SHOW_SEATS: (showId) => ['discovery_show_seats', showId],
  },
  EVENTS: {
    LIST: 'events_list',
    DETAILS: (id) => ['events_details', id],
  },
  SHOWS: {
    LIST: 'shows_list',
    DETAILS: (id) => ['shows_details', id],
    BY_EVENT: (eventId) => ['shows_by_event', eventId],
  },
  VENUES: {
    LIST: 'venues_list',
    DETAILS: (id) => ['venues_details', id],
  },
  BOOKINGS: {
    ALL: ['bookings'],
    LIST: (filters) => ['bookings', 'list', filters],
    DETAILS: (id) => ['bookings', 'details', id],
    HOLD: ['bookings', 'hold'], 
  },
  PAYMENTS: {
    DETAILS: (id) => ['payments', 'details', id],
  },
  TICKETS: {
    ALL: ['tickets'],
    LIST: (filters) => ['tickets', 'list', filters],
    DETAILS: (id) => ['tickets', 'details', id],
  },
  CALENDAR: {
    GOOGLE: (bookingId) => ['calendar', 'google', bookingId],
  }
};
