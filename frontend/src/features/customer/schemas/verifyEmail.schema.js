import { z } from 'zod';

export const verifyEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email('Invalid email address').max(255),
});
