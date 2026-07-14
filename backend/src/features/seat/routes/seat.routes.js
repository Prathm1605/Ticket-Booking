import express from 'express';
import * as seatController from '../controllers/seat.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  bulkCreateSeatsSchema,
  createSeatSchema,
  updateSeatSchema
} from '../schemas/seat.schema.js';

const router = express.Router({ mergeParams: true });

// All Seat routes are restricted to ADMIN
router.use(requireAuth, requireRole('ADMIN'));

// Base route when mounted via /api/v1/seats/:id
router.patch('/:id', validateRequest(updateSeatSchema), seatController.updateSeat);
router.delete('/:id', seatController.deleteSeat);

// Routes when mounted via /api/v1/halls/:hallId/seats
router.post('/bulk', validateRequest(bulkCreateSeatsSchema), seatController.bulkCreateSeats);
router.post('/', validateRequest(createSeatSchema), seatController.createSeat);
router.get('/', seatController.getSeatsByHallId);

export default router;
