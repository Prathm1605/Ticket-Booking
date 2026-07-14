import express from 'express';
import * as eventController from '../controllers/event.controller.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';

const router = express.Router();

router.use(requireAuth, requireRole('ORGANIZER'));

router.get('/', eventController.getOrganizerEvents);

export default router;
