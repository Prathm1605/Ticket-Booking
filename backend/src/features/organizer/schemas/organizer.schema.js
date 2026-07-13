import { z } from 'zod';

export const createOrganizerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  email: z.string().email('Invalid email address format'),
  phoneNumber: z.string().min(10, 'Phone number is required').optional()
});

// Production-grade password policy
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[\W_]/, 'Password must contain at least one special character');

export const activateOrganizerSchema = z.object({
  token: z.string().min(1, 'Activation token is required'),
  password: passwordSchema
});

// Admin updating organizer details (allowed to change more fields if needed, but keeping it strict for now)
export const updateOrganizerSchema = z.object({
  name: z.string().min(2).optional(),
  phoneNumber: z.string().optional()
});

export const updateStatusSchema = z.object({
  isActive: z.boolean({
    required_error: 'isActive is required',
    invalid_type_error: 'isActive must be a boolean'
  })
});

// Organizer updating their own profile (highly restricted)
export const organizerProfileSchema = z.object({
  name: z.string().min(2).optional(),
  phoneNumber: z.string().optional(),
  profileImage: z.string().url().optional()
});

export const querySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).default('10'),
  search: z.string().optional(),
  status: z.enum(['active', 'inactive', 'all']).default('active')
});
