import prisma from '../../../config/db.config.js';

export const findShowSeats = async (showId, seatIds) => {
  return await prisma.showSeat.findMany({
    where: {
      showId,
      seatId: { in: seatIds }
    },
    select: {
      id: true,
      showId: true,
      seatId: true,
      status: true,
      seat: {
        select: {
          rowIdentifier: true,
          seatNumber: true,
          category: {
            select: {
              id: true,
              name: true,
              color: true
            }
          }
        }
      }
    }
  });
};

export const findShowPricing = async (showId) => {
  return await prisma.showPricing.findMany({
    where: { showId },
    select: {
      seatCategoryId: true,
      price: true
    }
  });
};

export const createBookingTransaction = async (bookingData, bookingSeatsData, showSeatIds) => {
  return await prisma.$transaction(async (tx) => {
    // 1. Create the booking record
    const booking = await tx.booking.create({
      data: bookingData
    });

    // 2. Create the booking seats
    // We add the newly created bookingId to the mapping objects
    const mappedBookingSeats = bookingSeatsData.map(bs => ({
      ...bs,
      bookingId: booking.id
    }));

    await tx.bookingSeat.createMany({
      data: mappedBookingSeats
    });

    // 3. Update the show seats to BOOKED status
    await tx.showSeat.updateMany({
      where: {
        id: { in: showSeatIds }
      },
      data: {
        status: 'BOOKED'
      }
    });

    return booking;
  });
};

export const findBookingById = async (bookingId, userId) => {
  return await prisma.booking.findFirst({
    where: {
      id: bookingId,
      userId: userId
    },
    include: {
      bookingSeats: {
        include: {
          showSeat: {
            include: {
              seat: {
                include: {
                  category: true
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

export const findMyBookings = async (userId, skip, take) => {
  const [items, total] = await Promise.all([
    prisma.booking.findMany({
      where: { userId: userId },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        bookingSeats: {
          take: 1, // Include just one to derive the show context easily
          include: {
            showSeat: {
              include: {
                show: {
                  include: {
                    event: true
                  }
                }
              }
            }
          }
        }
      }
    }),
    prisma.booking.count({ where: { userId: userId } })
  ]);

  return { items, total };
};

// --- CANCELLATION METHODS --- //

export const findBookingForCancellation = async (bookingId, userId) => {
  return await prisma.booking.findFirst({
    where: {
      id: bookingId,
      userId: userId
    },
    include: {
      user: true,
      payments: true,
      bookingSeats: {
        include: {
          showSeat: {
            include: {
              show: true
            }
          }
        }
      }
    }
  });
};

export const updateBookingStatus = async (tx, bookingId, status) => {
  return await tx.booking.update({
    where: { id: bookingId },
    data: { 
      status,
      cancelledAt: status === 'CANCELLED' ? new Date() : undefined
    }
  });
};

export const updateShowSeatStatuses = async (tx, showSeatIds, status) => {
  return await tx.showSeat.updateMany({
    where: {
      id: { in: showSeatIds }
    },
    data: {
      status
    }
  });
};
