import express from 'express';
import * as bookingController from '../controllers/booking.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { holdSeatsSchema, releaseSeatsSchema, createBookingSchema, bookingIdParamSchema, getMyBookingsQuerySchema, cancelBookingSchema } from '../schemas/booking.schema.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

// Booking routes require authentication and CUSTOMER role
router.use(requireAuth, requireRole('CUSTOMER'));

// Temporary Hold Engine
router.post('/hold', validateRequest(holdSeatsSchema), bookingController.holdSeats);
router.delete('/hold', validateRequest(releaseSeatsSchema), bookingController.releaseSeats);
router.get('/hold', bookingController.getMyHolds);

// Booking Creation Engine
router.post('/', validateRequest(createBookingSchema), bookingController.createBooking);
router.get('/me', validateRequest(getMyBookingsQuerySchema, 'query'), bookingController.getMyBookings);
router.get('/:id', validateRequest(bookingIdParamSchema, 'params'), bookingController.getBookingDetails);

// Booking Cancellation Engine
router.post('/:bookingId/cancel', validateRequest(cancelBookingSchema, 'params'), bookingController.cancelBooking);

export default router;
