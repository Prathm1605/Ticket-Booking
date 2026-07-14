import { z } from 'zod';

export const calendarParamsSchema = z.object({
  bookingId: z.string().uuid({ message: 'Invalid booking ID format' })
});
