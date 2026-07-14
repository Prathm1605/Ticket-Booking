import { z } from 'zod';

export const validateTicketSchema = z.object({
  body: z.object({
    qrToken: z.string().min(1, 'QR token is required')
  })
});

export const validationHistoryParamSchema = z.object({
  bookingId: z.string().uuid('Invalid Booking ID')
});
