import { z } from 'zod';

const rowIdentifierSchema = z.string().trim().toUpperCase().min(1).max(10);

const rowDefinitionSchema = z.object({
  rowIdentifier: rowIdentifierSchema,
  startSeatNumber: z.number().int().min(1, 'Start seat number must be at least 1'),
  endSeatNumber: z.number().int().min(1, 'End seat number must be at least 1'),
  seatCategoryId: z.string().uuid('Invalid seat category ID')
}).refine(data => data.endSeatNumber >= data.startSeatNumber, {
  message: 'End seat number must be greater than or equal to start seat number',
  path: ['endSeatNumber']
});

export const bulkCreateSeatsSchema = z.object({
  rows: z.array(rowDefinitionSchema).min(1, 'At least one row definition is required')
});

export const createSeatSchema = z.object({
  rowIdentifier: rowIdentifierSchema,
  seatNumber: z.number().int().min(1),
  seatCategoryId: z.string().uuid('Invalid seat category ID')
});

export const updateSeatSchema = z.object({
  rowIdentifier: rowIdentifierSchema.optional(),
  seatNumber: z.number().int().min(1).optional(),
  seatCategoryId: z.string().uuid('Invalid seat category ID').optional()
});
