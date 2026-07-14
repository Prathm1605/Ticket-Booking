import { z } from 'zod';

export const showDiscoveryParamsSchema = z.object({
  showId: z.string().uuid('Invalid Show ID')
});
