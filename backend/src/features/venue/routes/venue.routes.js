import express from 'express';
import * as venueController from '../controllers/venue.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  createVenueSchema,
  updateVenueSchema,
  updateVenueStatusSchema
} from '../schemas/venue.schema.js';

const router = express.Router();

// All Venue routes are restricted to ADMIN
router.use(requireAuth, requireRole('ADMIN'));

router.post('/', validateRequest(createVenueSchema), venueController.createVenue);
router.get('/', venueController.getVenues);
router.get('/:id', venueController.getVenueById);
router.patch('/:id', validateRequest(updateVenueSchema), venueController.updateVenue);
router.patch('/:id/status', validateRequest(updateVenueStatusSchema), venueController.updateVenueStatus);
router.delete('/:id', venueController.deleteVenue);

export default router;
