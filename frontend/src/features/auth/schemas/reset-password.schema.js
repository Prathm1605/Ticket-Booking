import { z } from 'zod';
import { PASSWORD_REQUIREMENTS } from '../constants/auth.constants';

export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(PASSWORD_REQUIREMENTS.MIN_LENGTH, PASSWORD_REQUIREMENTS.MESSAGES.MIN_LENGTH)
    .regex(PASSWORD_REQUIREMENTS.REGEX.UPPERCASE, PASSWORD_REQUIREMENTS.MESSAGES.UPPERCASE)
    .regex(PASSWORD_REQUIREMENTS.REGEX.LOWERCASE, PASSWORD_REQUIREMENTS.MESSAGES.LOWERCASE)
    .regex(PASSWORD_REQUIREMENTS.REGEX.NUMBER, PASSWORD_REQUIREMENTS.MESSAGES.NUMBER)
    .regex(PASSWORD_REQUIREMENTS.REGEX.SPECIAL_CHAR, PASSWORD_REQUIREMENTS.MESSAGES.SPECIAL_CHAR),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: PASSWORD_REQUIREMENTS.MESSAGES.MATCH,
  path: ['confirmPassword'],
});
