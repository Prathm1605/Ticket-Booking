import { z } from 'zod';

export const holdSeatsSchema = z.object({
  showId: z.string().uuid('Invalid Show ID'),
  seatIds: z.array(z.string().uuid('Invalid Seat ID'))
    .min(1, 'At least one seat must be selected')
    .max(10, 'Cannot hold more than 10 seats at once')
    .refine((items) => new Set(items).size === items.length, {
      message: 'Duplicate seat IDs are not allowed'
    })
});

export const releaseSeatsSchema = holdSeatsSchema; // Identical validation for release
export const createBookingSchema = holdSeatsSchema; // Identical validation for creation payload

export const bookingIdParamSchema = z.object({
  id: z.string().uuid('Invalid Booking ID')
});

export const getMyBookingsQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).optional().default('10')
});

export const cancelBookingSchema = z.object({
  bookingId: z.string().uuid('Invalid Booking ID')
});
