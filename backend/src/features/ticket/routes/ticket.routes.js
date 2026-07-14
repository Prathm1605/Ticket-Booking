import express from 'express';
import * as ticketController from '../controllers/ticket.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { getMyTicketsQuerySchema, ticketIdParamSchema } from '../schemas/ticket.schema.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

// All ticket routes require authentication and CUSTOMER role
router.use(requireAuth, requireRole('CUSTOMER'));

router.get('/', validateRequest(getMyTicketsQuerySchema, 'query'), ticketController.getMyTickets);
router.get('/:bookingId', validateRequest(ticketIdParamSchema, 'params'), ticketController.getTicketDetails);

export default router;
