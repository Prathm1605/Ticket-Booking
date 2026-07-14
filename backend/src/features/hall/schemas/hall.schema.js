import { z } from 'zod';

export const createHallSchema = z.object({
  venueId: z.string().uuid('Invalid venue ID format'),
  name: z.string().trim().min(1, 'Hall name is required').max(100, 'Hall name cannot exceed 100 characters'),
  description: z.string().trim().max(500, 'Description cannot exceed 500 characters').optional().nullable()
});

export const updateHallSchema = z.object({
  name: z.string().trim().min(1, 'Hall name is required').max(100, 'Hall name cannot exceed 100 characters').optional(),
  description: z.string().trim().max(500, 'Description cannot exceed 500 characters').optional().nullable()
});

export const updateHallStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' })
});
