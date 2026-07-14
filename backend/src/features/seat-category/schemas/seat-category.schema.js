import { z } from 'zod';

const hexColorRegex = /^#([0-9A-F]{3}){1,2}$/i;

export const createSeatCategorySchema = z.object({
  name: z.string().trim().min(1, 'Category name is required').max(100, 'Category name cannot exceed 100 characters'),
  description: z.string().trim().max(500, 'Description cannot exceed 500 characters').optional().nullable(),
  color: z.string().trim().regex(hexColorRegex, 'Color must be a valid HEX code (e.g., #FFD700)').optional().nullable(),
  displayOrder: z.number().int().min(0, 'Display order must be 0 or greater').optional().nullable()
});

export const updateSeatCategorySchema = z.object({
  name: z.string().trim().min(1, 'Category name is required').max(100, 'Category name cannot exceed 100 characters').optional(),
  description: z.string().trim().max(500, 'Description cannot exceed 500 characters').optional().nullable(),
  color: z.string().trim().regex(hexColorRegex, 'Color must be a valid HEX code (e.g., #FFD700)').optional().nullable(),
  displayOrder: z.number().int().min(0, 'Display order must be 0 or greater').optional().nullable(),
  isActive: z.boolean().optional()
});

export const updateSeatCategoryStatusSchema = z.object({
  isActive: z.boolean({ required_error: 'isActive is required' })
});
