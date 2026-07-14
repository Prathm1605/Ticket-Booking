import express from 'express';
import * as passwordController from '../controllers/password.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema
} from '../schemas/password.schema.js';

const router = express.Router();

// Public Endpoints
router.post('/forgot', validateRequest(forgotPasswordSchema), passwordController.forgotPassword);
router.post('/reset', validateRequest(resetPasswordSchema), passwordController.resetPassword);

// Protected Endpoint
router.post('/change', requireAuth, validateRequest(changePasswordSchema), passwordController.changePassword);

export default router;
