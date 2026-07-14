import { z } from 'zod';

export const getMyTicketsQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).optional().default('10'),
  includeCancelled: z.string().transform(val => val === 'true').optional().default('false')
});

export const ticketIdParamSchema = z.object({
  bookingId: z.string().uuid('Invalid Booking ID')
});
