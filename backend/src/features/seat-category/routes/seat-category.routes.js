import express from 'express';
import * as categoryController from '../controllers/seat-category.controller.js';
import { validateRequest } from '../../../middlewares/validate.middleware.js';
import { requireAuth } from '../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../middlewares/role.middleware.js';
import {
  createSeatCategorySchema,
  updateSeatCategorySchema,
  updateSeatCategoryStatusSchema
} from '../schemas/seat-category.schema.js';

const router = express.Router();

// All Seat Category routes are restricted to ADMIN
router.use(requireAuth, requireRole('ADMIN'));

router.post('/', validateRequest(createSeatCategorySchema), categoryController.createCategory);
router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategoryById);
router.patch('/:id', validateRequest(updateSeatCategorySchema), categoryController.updateCategory);
router.patch('/:id/status', validateRequest(updateSeatCategoryStatusSchema), categoryController.updateCategoryStatus);
router.delete('/:id', categoryController.deleteCategory);

export default router;
