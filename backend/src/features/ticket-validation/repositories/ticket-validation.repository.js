import prisma from '../../../config/db.config.js';

export const findBookingByQrTokenTransaction = async (tx, qrToken) => {
  return await tx.booking.findUnique({
    where: { qrToken },
    include: {
      user: true, // Needed for customerName
      payments: true,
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

export const markTicketCheckedIn = async (tx, bookingId) => {
  return await tx.booking.update({
    where: { id: bookingId },
    data: { checkedInAt: new Date() }
  });
};

export const findValidationHistory = async (bookingId) => {
  return await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      bookingSeats: {
        take: 1,
        include: {
          showSeat: {
            include: {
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
