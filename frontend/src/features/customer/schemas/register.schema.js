import { z } from 'zod';
import { PASSWORD_REQUIREMENTS } from '../../auth/constants/auth.constants';

export const registerSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(50),
  lastName: z.string().trim().min(1, 'Last name is required').max(50),
  email: z.string().trim().toLowerCase().email('Invalid email address').max(255),
  phoneNumber: z.string().trim().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format').optional().or(z.literal('')),
  password: z.string()
    .min(PASSWORD_REQUIREMENTS.MIN_LENGTH, PASSWORD_REQUIREMENTS.MESSAGES.MIN_LENGTH)
    .max(PASSWORD_REQUIREMENTS.MAX_LENGTH)
    .regex(PASSWORD_REQUIREMENTS.REGEX.UPPERCASE, PASSWORD_REQUIREMENTS.MESSAGES.UPPERCASE)
    .regex(PASSWORD_REQUIREMENTS.REGEX.LOWERCASE, PASSWORD_REQUIREMENTS.MESSAGES.LOWERCASE)
    .regex(PASSWORD_REQUIREMENTS.REGEX.NUMBER, PASSWORD_REQUIREMENTS.MESSAGES.NUMBER)
    .regex(PASSWORD_REQUIREMENTS.REGEX.SPECIAL_CHAR, PASSWORD_REQUIREMENTS.MESSAGES.SPECIAL_CHAR),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
  termsAccepted: z.boolean().refine(val => val === true, 'You must accept the terms and conditions')
}).refine(data => data.password === data.confirmPassword, {
  message: PASSWORD_REQUIREMENTS.MESSAGES.MATCH,
  path: ['confirmPassword']
});
