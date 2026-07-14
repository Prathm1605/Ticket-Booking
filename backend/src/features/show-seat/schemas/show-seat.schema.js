import { z } from 'zod';

export const bulkUpdateStatusSchema = z.object({
  showSeatIds: z.array(z.string().uuid('Invalid ShowSeat ID')).min(1, 'At least one showSeatId is required'),
  status: z.enum(['AVAILABLE', 'BLOCKED'], {
    errorMap: () => ({ message: 'Organizers can only manually set status to AVAILABLE or BLOCKED' })
  })
});
