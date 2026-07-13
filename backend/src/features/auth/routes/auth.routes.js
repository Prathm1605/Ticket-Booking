import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { loginSchema } from '../schemas/auth.schema.js';

const router = express.Router();

// Public routes
router.post('/login', validateRequest(loginSchema), authController.login);
router.post('/refresh', authController.refresh);

// Protected routes (require session via Refresh Token or Access Token)
router.post('/logout', authController.logout); // Reads cookie, no access token strictly required, but usually called when logged in
router.get('/me', requireAuth, authController.getMe);

export default router;
