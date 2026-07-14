import express from 'express';
import * as hallController from '../controllers/hall.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  createHallSchema,
  updateHallSchema,
  updateHallStatusSchema
} from '../schemas/hall.schema.js';

const router = express.Router();

// All Hall routes are restricted to ADMIN
router.use(requireAuth, requireRole('ADMIN'));

router.post('/', validateRequest(createHallSchema), hallController.createHall);
router.get('/', hallController.getHalls);
router.get('/:id', hallController.getHallById);
router.patch('/:id', validateRequest(updateHallSchema), hallController.updateHall);
router.patch('/:id/status', validateRequest(updateHallStatusSchema), hallController.updateHallStatus);
router.delete('/:id', hallController.deleteHall);

export default router;
