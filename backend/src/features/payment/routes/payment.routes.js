import express from 'express';
import * as paymentController from '../controllers/payment.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { initiatePaymentSchema, webhookPaymentSchema, bookingConfirmationParamSchema } from '../schemas/payment.schema.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

// All payment routes require authentication and CUSTOMER role
router.use(requireAuth, requireRole('CUSTOMER'));

router.post('/initiate', validateRequest(initiatePaymentSchema), paymentController.initiatePayment);
router.post('/webhook', validateRequest(webhookPaymentSchema), paymentController.verifyWebhook);
router.get('/bookings/:bookingId/confirmation', validateRequest(bookingConfirmationParamSchema, 'params'), paymentController.getBookingConfirmation);

export default router;
