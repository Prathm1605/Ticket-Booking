import express from 'express';
import * as pricingController from '../controllers/show-pricing.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  createPricingSchema,
  bulkCreatePricingSchema,
  updatePricingSchema
} from '../schemas/show-pricing.schema.js';

const router = express.Router({ mergeParams: true });

// All Show Pricing routes are restricted to ORGANIZER
router.use(requireAuth, requireRole('ORGANIZER'));

// Base route when mounted via /api/v1/show-pricing
router.post('/bulk', validateRequest(bulkCreatePricingSchema), pricingController.bulkCreatePricing);
router.post('/', validateRequest(createPricingSchema), pricingController.createPricing);
router.get('/', pricingController.getPricing);
router.get('/:id', pricingController.getPricingById);
router.patch('/:id', validateRequest(updatePricingSchema), pricingController.updatePricing);
router.delete('/:id', pricingController.deletePricing);

export default router;
