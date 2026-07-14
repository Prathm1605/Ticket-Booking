import prisma from '../../../config/db.config.js';

export const findPendingBooking = async (bookingId, userId) => {
  return await prisma.booking.findFirst({
    where: {
      id: bookingId,
      userId: userId,
      status: 'PENDING'
    },
    include: {
      user: true
    }
  });
};

export const findPaymentByBooking = async (bookingId) => {
  return await prisma.payment.findFirst({
    where: { bookingId }
  });
};

export const createPayment = async (tx, data) => {
  return await tx.payment.create({ data });
};

export const updateBookingConfirmation = async (tx, bookingId, updateData) => {
  return await tx.booking.update({
    where: { id: bookingId },
    data: updateData
  });
};

export const getBookingConfirmationDetails = async (bookingId, userId) => {
  return await prisma.booking.findFirst({
    where: {
      id: bookingId,
      userId: userId,
      status: 'BOOKING_CONFIRMED'
    },
    include: {
      payments: {
        take: 1,
        orderBy: { createdAt: 'desc' }
      },
      bookingSeats: {
        include: {
          showSeat: {
            include: {
              seat: true,
              show: {
                include: {
                  event: true,
                  venue: true,
                  hall: true
                }
              }
            }
          }
        }
      }
    }
  });
};
