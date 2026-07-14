import { z } from 'zod';

export const holdRequestSchema = z.object({
  showId: z.string().uuid('Invalid Show ID'),
  seatIds: z.array(z.string().uuid('Invalid Seat ID')).min(1, 'Select at least 1 seat').max(10, 'Maximum 10 seats allowed'),
});
