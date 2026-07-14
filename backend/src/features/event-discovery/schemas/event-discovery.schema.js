import { z } from 'zod';

export const eventDiscoveryQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
  limit: z.string().regex(/^\d+$/).transform(Number).optional(),
  search: z.string().optional(),
  genre: z.string().optional(),
  language: z.string().optional(),
  certificate: z.string().optional(),
  city: z.string().optional(),
  date: z.string().datetime({ message: 'Invalid date format' }).optional(),
  sort: z.enum(['upcoming', 'newest', 'title']).optional()
});
