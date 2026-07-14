import { ROUTES } from '../shared/constants/routes';

export const routeBreadcrumbs = {
  [ROUTES.HOME]: 'Home',
  [ROUTES.EVENTS]: 'Events',
  
  [ROUTES.CUSTOMER.DASHBOARD]: 'Customer Dashboard',
  [ROUTES.CUSTOMER.BOOKINGS]: 'My Bookings',
  [ROUTES.CUSTOMER.TICKETS]: 'My Tickets',
  [ROUTES.CUSTOMER.PROFILE]: 'Profile',

  [ROUTES.ORGANIZER.DASHBOARD]: 'Organizer Dashboard',
  [ROUTES.ORGANIZER.EVENTS]: 'Events',
  [ROUTES.ORGANIZER.SHOWS]: 'Shows',
  [ROUTES.ORGANIZER.VENUES]: 'Venues',
  [ROUTES.ORGANIZER.PRICING]: 'Pricing',
  [ROUTES.ORGANIZER.REPORTS]: 'Reports',

  [ROUTES.ADMIN.DASHBOARD]: 'Admin Dashboard',
  [ROUTES.ADMIN.USERS]: 'User Management',
  [ROUTES.ADMIN.REPORTS]: 'Platform Reports',
  [ROUTES.ADMIN.TICKET_VALIDATION]: 'Ticket Validation',
};
