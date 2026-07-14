import express from 'express';
import * as discoveryController from '../controllers/event-discovery.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { eventDiscoveryQuerySchema } from '../schemas/event-discovery.schema.js';

const router = express.Router();

// Publicly accessible discovery routes
router.get('/featured', discoveryController.getFeaturedEvents);
router.get('/', validateRequest(eventDiscoveryQuerySchema, 'query'), discoveryController.getEvents);
router.get('/:id', validateRequest(eventDiscoveryQuerySchema, 'query'), discoveryController.getEventDetails);

export default router;
