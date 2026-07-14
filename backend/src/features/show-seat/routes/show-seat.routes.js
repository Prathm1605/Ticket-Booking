import express from 'express';
import * as showSeatController from '../controllers/show-seat.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import { bulkUpdateStatusSchema } from '../schemas/show-seat.schema.js';

const router = express.Router({ mergeParams: true }); // mergeParams is required because showId is in the parent path

// All routes are currently restricted to ORGANIZER
// In the future, GET could be open to customers/guests for seat map rendering
router.use(requireAuth, requireRole('ORGANIZER'));

router.post('/generate', showSeatController.generateShowSeats);
router.get('/', showSeatController.getShowSeats);
router.patch('/bulk-status', validateRequest(bulkUpdateStatusSchema), showSeatController.bulkUpdateStatus);

export default router;
