import express from 'express';
import * as waitlistController from '../controllers/waitlist.controller.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

// All waitlist routes are for customers only
router.use(requireAuth);
router.use(requireRole('CUSTOMER'));

router.post('/', waitlistController.joinWaitlist);
router.get('/', waitlistController.getMyWaitlist);
router.delete('/:id', waitlistController.leaveWaitlist);

export default router;
