import express from 'express';
import * as showController from '../controllers/show.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  createShowSchema,
  updateShowSchema,
  updateShowStatusSchema
} from '../schemas/show.schema.js';

const router = express.Router();

router.use(requireAuth, requireRole('ORGANIZER'));

router.post('/', validateRequest(createShowSchema), showController.createShow);
router.get('/', showController.getShows);
router.get('/:id', showController.getShowById);
router.patch('/:id', validateRequest(updateShowSchema), showController.updateShow);
router.patch('/:id/status', validateRequest(updateShowStatusSchema), showController.updateStatus);
router.delete('/:id', showController.deleteShow);

export default router;
