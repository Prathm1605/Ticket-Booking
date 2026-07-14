import express from 'express';
import * as validationController from '../controllers/ticket-validation.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { validateTicketSchema, validationHistoryParamSchema } from '../schemas/ticket-validation.schema.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

// Validation routes require authentication and ADMIN role (acting as staff)
router.use(requireAuth, requireRole('ADMIN'));

router.post('/validate', validateRequest(validateTicketSchema), validationController.validateTicket);
router.get('/:bookingId/validation', validateRequest(validationHistoryParamSchema, 'params'), validationController.getValidationHistory);

export default router;
