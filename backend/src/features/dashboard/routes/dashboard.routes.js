import express from 'express';
import * as dashboardController from '../controllers/dashboard.controller.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

// Both ADMIN and ORGANIZER share these reporting endpoints
// Service layer automatically scopes data by role
const reportingRoles = ['ADMIN', 'ORGANIZER'];

// --- DASHBOARD ENDPOINTS ---

router.get('/dashboard/admin',
  requireAuth,
  requireRole('ADMIN'),
  dashboardController.getAdminDashboard
);

router.get('/dashboard/organizer',
  requireAuth,
  requireRole('ORGANIZER'),
  dashboardController.getOrganizerDashboard
);

// --- REPORTING ENDPOINTS ---

router.get('/reports/revenue',
  requireAuth,
  requireRole(...reportingRoles),
  dashboardController.getRevenueReport
);

router.get('/reports/bookings',
  requireAuth,
  requireRole(...reportingRoles),
  dashboardController.getBookingReport
);

router.get('/reports/events',
  requireAuth,
  requireRole(...reportingRoles),
  dashboardController.getEventReport
);

router.get('/reports/shows',
  requireAuth,
  requireRole(...reportingRoles),
  dashboardController.getShowReport
);

export default router;
