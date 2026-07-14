import prisma from '../../../config/db.config.js';

export const findCustomerTicketsWithRelations = async (userId, skip, take, includeCancelled) => {
  const where = {
    userId,
    status: includeCancelled ? { in: ['BOOKING_CONFIRMED', 'CANCELLED'] } : 'BOOKING_CONFIRMED'
  };

  const [items, total] = await Promise.all([
    prisma.booking.findMany({
      where,
      skip,
      take,
      orderBy: [
        {
          bookingSeats: {
            _count: 'desc'
          }
        },
        { createdAt: 'desc' }
      ],
      include: {
        bookingSeats: {
          take: 1, // Enough to extract event/show info for list view
          include: {
            showSeat: {
              include: {
                show: {
                  include: {
                    event: true,
                    venue: true
                  }
                }
              }
            }
          }
        }
      }
    }),
    prisma.booking.count({ where })
  ]);

  return { items, total };
};

export const findTicketByBookingIdWithRelations = async (bookingId, userId) => {
  return await prisma.booking.findFirst({
    where: {
      id: bookingId,
      userId
    },
    include: {
      bookingSeats: {
        include: {
          showSeat: {
            include: {
              seat: {
                include: {
                  seatCategory: true
                }
              },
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
