import express from 'express';
import * as eventController from '../controllers/event.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  createEventSchema,
  updateEventSchema,
  updateEventStatusSchema
} from '../schemas/event.schema.js';

const router = express.Router();

// Public routes (OptionalAuth middleware would be ideal here if we had one, but we'll use a hack to pass req.user if token exists)
// For now, these are completely public
router.get('/', eventController.getPublicEvents);

// A simple middleware to optionally extract user if token is provided, without rejecting if not provided
const optionalAuth = (req, res, next) => {
  // Try to use requireAuth, but catch and ignore errors
  requireAuth(req, res, (err) => {
    if (err) {
      req.user = null;
    }
    next();
  });
};

router.get('/:id', optionalAuth, eventController.getEventById);

// Organizer routes
router.use(requireAuth, requireRole('ORGANIZER'));
router.post('/', validateRequest(createEventSchema), eventController.createEvent);
router.patch('/:id', validateRequest(updateEventSchema), eventController.updateEvent);
router.patch('/:id/status', validateRequest(updateEventStatusSchema), eventController.updateStatus);
router.delete('/:id', eventController.deleteEvent);

export default router;
