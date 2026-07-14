import { z } from 'zod';

export const createShowSchema = z.object({
  eventId: z.string().uuid('Invalid Event ID'),
  venueId: z.string().uuid('Invalid Venue ID'),
  hallId: z.string().uuid('Invalid Hall ID'),
  startTime: z.string().datetime({ message: 'Invalid start time format' }),
  endTime: z.string().datetime({ message: 'Invalid end time format' }),
  availableFrom: z.string().datetime({ message: 'Invalid available from format' }),
  bookingCloseTime: z.string().datetime({ message: 'Invalid booking close time format' }),
  screenFormat: z.enum(['2D', '3D', 'IMAX', '4DX']).optional().nullable()
});

export const updateShowSchema = z.object({
  eventId: z.string().uuid('Invalid Event ID').optional(),
  venueId: z.string().uuid('Invalid Venue ID').optional(),
  hallId: z.string().uuid('Invalid Hall ID').optional(),
  startTime: z.string().datetime({ message: 'Invalid start time format' }).optional(),
  endTime: z.string().datetime({ message: 'Invalid end time format' }).optional(),
  availableFrom: z.string().datetime({ message: 'Invalid available from format' }).optional(),
  bookingCloseTime: z.string().datetime({ message: 'Invalid booking close time format' }).optional(),
  screenFormat: z.enum(['2D', '3D', 'IMAX', '4DX']).optional().nullable()
});

export const updateShowStatusSchema = z.object({
  status: z.enum(['SCHEDULED', 'BOOKING_OPEN', 'BOOKING_CLOSED', 'RUNNING', 'COMPLETED', 'CANCELLED'], {
    errorMap: () => ({ message: 'Invalid show status' })
  })
});
