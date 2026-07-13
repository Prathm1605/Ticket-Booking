import express from 'express';
import * as customerController from '../controllers/customer.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  registerCustomerSchema,
  verifyEmailSchema,
  resendVerificationSchema,
  updateProfileSchema
} from '../schemas/customer.schema.js';

const router = express.Router();

// ----------------------------------------------------
// Public Endpoints
// ----------------------------------------------------
router.post('/register', validateRequest(registerCustomerSchema), customerController.registerCustomer);
router.post('/verify-email', validateRequest(verifyEmailSchema), customerController.verifyEmail);
router.post('/resend-verification', validateRequest(resendVerificationSchema), customerController.resendVerification);

// ----------------------------------------------------
// Protected Endpoints (CUSTOMER only)
// ----------------------------------------------------
router.use(requireAuth, requireRole('CUSTOMER'));

router.get('/profile', customerController.getMyProfile);
router.patch('/profile', validateRequest(updateProfileSchema), customerController.updateMyProfile);
router.delete('/profile', customerController.deleteMyAccount);

export default router;
