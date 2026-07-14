import express from 'express';
import * as showDiscoveryController from '../controllers/show-discovery.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { showDiscoveryParamsSchema } from '../schemas/show-discovery.schema.js';

const router = express.Router();

// Publicly accessible discovery routes
router.get('/:showId', validateRequest(showDiscoveryParamsSchema, 'params'), showDiscoveryController.getShowDetails);
router.get('/:showId/seats', validateRequest(showDiscoveryParamsSchema, 'params'), showDiscoveryController.getSeatMap);

export default router;
