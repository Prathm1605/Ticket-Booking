import express from 'express';
import * as adminUsersController from '../controllers/admin-users.controller.js';
import { requireAuth } from '../../../../middlewares/auth.middleware.js';
import { requireRole } from '../../../../middlewares/role.middleware.js';

const router = express.Router();

// All routes require authentication and ADMIN role
router.use(requireAuth, requireRole('ADMIN'));

// List users with filtering, sorting, and pagination
router.get('/', adminUsersController.getUsers);

// Get specific user details
router.get('/:id', adminUsersController.getUserById);

// Update user (e.g. status suspension/activation)
router.patch('/:id/status', adminUsersController.updateUserStatus);

// Soft delete user
router.delete('/:id', adminUsersController.deleteUser);

export default router;
