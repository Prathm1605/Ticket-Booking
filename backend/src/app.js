import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

import authRoutes from './features/auth/routes/auth.routes.js';
import organizerRoutes from './features/organizer/routes/organizer.routes.js';
import customerRoutes from './features/customer/routes/customer.routes.js';
import passwordRoutes from './features/password/routes/password.routes.js';
import venueRoutes from './features/venue/routes/venue.routes.js';
import hallRoutes from './features/hall/routes/hall.routes.js';
import seatCategoryRoutes from './features/seat-category/routes/seat-category.routes.js';
import seatRoutes from './features/seat/routes/seat.routes.js';
import showPricingRoutes from './features/show-pricing/routes/show-pricing.routes.js';
import eventRoutes from './features/event/routes/event.routes.js';
import organizerEventRoutes from './features/event/routes/organizer-event.routes.js';
import showRoutes from './features/show/routes/show.routes.js';
import showSeatRoutes from './features/show-seat/routes/show-seat.routes.js';
import eventDiscoveryRoutes from './features/event-discovery/routes/event-discovery.routes.js';
import showDiscoveryRoutes from './features/show-discovery/routes/show-discovery.routes.js';
import bookingRoutes from './features/booking/routes/booking.routes.js';
import paymentRoutes from './features/payment/routes/payment.routes.js';
import ticketRoutes from './features/ticket/routes/ticket.routes.js';
import ticketValidationRoutes from './features/ticket-validation/routes/ticket-validation.routes.js';
import dashboardRoutes from './features/dashboard/routes/dashboard.routes.js';
import waitlistRoutes from './features/waitlist/routes/waitlist.routes.js';
import calendarRoutes from './features/calendar/routes/calendar.routes.js';
import adminUsersRoutes from './features/admin/users/routes/admin-users.routes.js';
import adminOrganizersRoutes from './features/admin/organizers/routes/admin-organizers.routes.js';
import { setupSwagger } from './config/swagger.js';
import logger from './config/logger.config.js';

const app = express();

// Security and utility middlewares
app.use(helmet());
app.use(cors({ 
  origin: process.env.CLIENT_URL || '*',
  credentials: true 
}));
app.use(compression());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'UP',
      timestamp: new Date().toISOString()
    }
  });
});

// API Documentation
setupSwagger(app);

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/organizers', organizerRoutes);
app.use('/api/v1/customers', customerRoutes);
app.use('/api/v1/password', passwordRoutes);
app.use('/api/v1/venues', venueRoutes);
app.use('/api/v1/halls', hallRoutes);
app.use('/api/v1/halls/:hallId/seats', seatRoutes);
app.use('/api/v1/seats', seatRoutes);
app.use('/api/v1/seat-categories', seatCategoryRoutes);
app.use('/api/v1/show-pricing', showPricingRoutes);
app.use('/api/v1/shows/:showId/pricing', showPricingRoutes);
app.use('/api/v1/events', eventRoutes);
app.use('/api/v1/organizers/events', organizerEventRoutes);
app.use('/api/v1/shows', showRoutes);
app.use('/api/v1/shows/:showId/seats', showSeatRoutes);
app.use('/api/v1/public/events', eventDiscoveryRoutes);
app.use('/api/v1/public/shows', showDiscoveryRoutes);
app.use('/api/v1/bookings', bookingRoutes); // Restored correct bookings path from previous plan
app.use('/api/v1/booking', bookingRoutes); // Kept for backwards compatibility with postman collections just in case
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/tickets', ticketValidationRoutes);
app.use('/api/v1/tickets', ticketRoutes);
app.use('/api/v1', dashboardRoutes);
app.use('/api/v1/waitlist', waitlistRoutes);
app.use('/api/v1/bookings', calendarRoutes);
app.use('/api/v1/admin/users', adminUsersRoutes);
app.use('/api/v1/admin/organizers', adminOrganizersRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'The requested resource was not found.'
    }
  });
});

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_SERVER_ERROR',
      message: err.message || 'An unexpected error occurred.'
    }
  });
});

export default app;
