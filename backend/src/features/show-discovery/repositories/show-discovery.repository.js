import prisma from '../../../config/db.config.js';

export const findPublicShowDetails = async (showId) => {
  return await prisma.show.findUnique({
    where: { id: showId },
    select: {
      id: true,
      startTime: true,
      endTime: true,
      screenFormat: true,
      status: true,
      deletedAt: true,
      event: {
        select: {
          id: true,
          title: true,
          description: true,
          posterUrl: true,
          genre: true,
          language: true,
          certificate: true,
          durationMinutes: true,
          status: true,
          deletedAt: true
        }
      },
      venue: {
        select: {
          id: true,
          name: true,
          address: true,
          city: true,
          state: true,
          isActive: true,
          deletedAt: true
        }
      },
      hall: {
        select: {
          id: true,
          name: true,
          isActive: true,
          deletedAt: true
        }
      }
    }
  });
};

export const findPublicShowSeats = async (showId) => {
  return await prisma.showSeat.findMany({
    where: { showId },
    orderBy: [
      { seat: { rowIdentifier: 'asc' } },
      { seat: { seatNumber: 'asc' } }
    ],
    select: {
      id: true,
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
