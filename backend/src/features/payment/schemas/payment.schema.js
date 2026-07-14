import { z } from 'zod';

export const initiatePaymentSchema = z.object({
  body: z.object({
    bookingId: z.string().uuid('Invalid Booking ID')
  })
});

export const webhookPaymentSchema = z.object({
  body: z.object({
    bookingId: z.string().uuid('Invalid Booking ID'),
    amount: z.number().positive('Amount must be positive'),
    status: z.enum(['SUCCESS', 'FAILED']),
    providerTransactionId: z.string().min(1, 'Transaction ID is required')
  })
});

export const bookingConfirmationParamSchema = z.object({
  bookingId: z.string().uuid('Invalid Booking ID')
});
