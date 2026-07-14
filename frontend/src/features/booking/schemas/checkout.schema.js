import { z } from 'zod';

// We don't have complex form fields yet for checkout beyond the holdId and basic details,
// but we prepare a schema for any upcoming customer input.
export const checkoutSchema = z.object({
  holdId: z.string().uuid('Invalid Hold Reference'),
});
