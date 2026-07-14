import prisma from '../../../config/db.config.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const validateConfirmedBooking = async (bookingId, userId) => {
  const booking = await prisma.booking.findFirst({
    where: {
      id: bookingId,
      userId
    },
    select: {
      id: true,
      status: true
    }
  });

  if (!booking) {
    throw new AppError('Booking not found', 404, ERROR_CODES.BOOKING_NOT_FOUND);
  }

  if (booking.status !== 'BOOKING_CONFIRMED') {
    throw new AppError('Calendar events can only be generated for confirmed bookings', 400, ERROR_CODES.BOOKING_NOT_CONFIRMED);
  }

  return booking;
};

export const buildCalendarContext = async (bookingId, userId) => {
  return await prisma.booking.findFirst({
    where: {
      id: bookingId,
      userId,
      status: 'BOOKING_CONFIRMED'
    },
    include: {
      bookingSeats: {
        include: {
          showSeat: {
            include: {
              seat: true
            }
          }
        }
      },
      show: {
        include: {
          event: true,
          hall: true,
          venue: true
        }
      }
    }
  });
};
