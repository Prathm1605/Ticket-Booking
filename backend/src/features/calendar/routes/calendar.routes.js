import express from 'express';
import * as calendarController from '../controllers/calendar.controller.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

// Calendar routes are for authenticated customers
router.use(requireAuth);
router.use(requireRole('CUSTOMER'));

// These will be mounted under /api/v1/bookings
router.get('/:bookingId/calendar/google', calendarController.getGoogleCalendarLink);
router.get('/:bookingId/calendar/ics', calendarController.downloadICS);

export default router;
