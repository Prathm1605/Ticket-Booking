import express from 'express';
import * as adminOrganizersController from '../controllers/admin-organizers.controller.js';
import { requireAuth } from '../../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../../middlewares/role.middleware.js';

const router = express.Router();

// All routes require authentication and ADMIN role
router.use(requireAuth, requireRole('ADMIN'));

// List organizers with filtering, sorting, and pagination
router.get('/', adminOrganizersController.getOrganizers);

// Get specific organizer details
router.get('/:id', adminOrganizersController.getOrganizerById);

// Update organizer status (Approve/Suspend)
router.patch('/:id/status', adminOrganizersController.updateOrganizerStatus);

// Soft delete organizer
router.delete('/:id', adminOrganizersController.deleteOrganizer);

export default router;
