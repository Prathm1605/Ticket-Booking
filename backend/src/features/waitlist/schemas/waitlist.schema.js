import { z } from 'zod';

export const waitlistRegistrationSchema = z.object({
  showId: z.string().uuid({ message: 'Invalid show ID format' }),
  seatCategoryId: z.string().uuid({ message: 'Invalid seat category ID format' })
});
