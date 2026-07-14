import { z } from 'zod';

export const createEventSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200),
  description: z.string().trim().max(2000).optional().nullable(),
  posterUrl: z.string().url('Invalid URL format for poster').optional().nullable(),
  genre: z.string().trim().max(100).optional().nullable(),
  durationMinutes: z.number().int().positive('Duration must be greater than zero').optional().nullable(),
  language: z.string().trim().max(50).optional().nullable(),
  certificate: z.string().trim().max(20).optional().nullable()
});

export const updateEventSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200).optional(),
  description: z.string().trim().max(2000).optional().nullable(),
  posterUrl: z.string().url('Invalid URL format for poster').optional().nullable(),
  genre: z.string().trim().max(100).optional().nullable(),
  durationMinutes: z.number().int().positive('Duration must be greater than zero').optional().nullable(),
  language: z.string().trim().max(50).optional().nullable(),
  certificate: z.string().trim().max(20).optional().nullable()
});

export const updateEventStatusSchema = z.object({
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED'], {
    errorMap: () => ({ message: 'Invalid status. Must be DRAFT, PUBLISHED, or ARCHIVED' })
  })
});
