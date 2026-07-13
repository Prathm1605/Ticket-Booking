import express from 'express';
import * as organizerController from '../controllers/organizer.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  createOrganizerSchema,
  updateOrganizerSchema,
  activateOrganizerSchema,
  updateStatusSchema,
  organizerProfileSchema,
  querySchema
} from '../schemas/organizer.schema.js';

const router = express.Router();

// ----------------------------------------------------
// Public Endpoints
// ----------------------------------------------------
router.post('/activate', validateRequest(activateOrganizerSchema), organizerController.activateOrganizer);

// ----------------------------------------------------
// Organizer Protected Endpoints
// ----------------------------------------------------
router.get('/profile', requireAuth, requireRole('ORGANIZER'), organizerController.getMyProfile);
router.patch('/profile', requireAuth, requireRole('ORGANIZER'), validateRequest(organizerProfileSchema), organizerController.updateMyProfile);

// ----------------------------------------------------
// Admin Protected Endpoints
// ----------------------------------------------------
router.use(requireAuth, requireRole('ADMIN')); // Apply to all routes below

router.post('/', validateRequest(createOrganizerSchema), organizerController.createOrganizer);
router.get('/', validateRequest(querySchema), organizerController.getOrganizers);
router.get('/:id', organizerController.getOrganizerById);
router.patch('/:id', validateRequest(updateOrganizerSchema), organizerController.updateOrganizer);
router.patch('/:id/status', validateRequest(updateStatusSchema), organizerController.updateOrganizerStatus);
router.delete('/:id', organizerController.deleteOrganizer);

export default router;
