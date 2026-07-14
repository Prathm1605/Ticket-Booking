import prisma from '../../../config/db.config.js';

export const getShowForGeneration = async (showId) => {
  return await prisma.show.findFirst({
    where: { id: showId, deletedAt: null },
    include: {
      event: { select: { organizerId: true } },
      hall: {
        select: {
          id: true,
          seats: {
            where: { deletedAt: null },
            select: { id: true }
          }
        }
      }
    }
  });
};

export const showAlreadyGenerated = async (showId, expectedSeatCount) => {
  const currentCount = await prisma.showSeat.count({
    where: { showId }
  });
  return currentCount >= expectedSeatCount && expectedSeatCount > 0;
};

export const bulkGenerateShowSeats = async (showSeatsData) => {
  return await prisma.showSeat.createMany({
    data: showSeatsData,
    skipDuplicates: true
  });
};

export const findShowSeats = async (showId, query, skip, take, orderBy) => {
  const where = { showId };
  if (query.status) {
    where.status = query.status;
  }
  if (query.search) {
    where.seat = {
      OR: [
        { rowIdentifier: { contains: query.search, mode: 'insensitive' } }
      ]
    };
    // If search is a number, we could add seatNumber check, but since seatNumber is Int, 
    // we just use string operations on rowIdentifier for now, or add if it matches a number.
    const searchNum = parseInt(query.search, 10);
    if (!isNaN(searchNum)) {
      where.seat.OR.push({ seatNumber: searchNum });
    }
  }

  const [data, total] = await Promise.all([
    prisma.showSeat.findMany({
      where,
      skip,
      take,
      orderBy,
      include: {
        seat: {
          select: {
            rowIdentifier: true,
            seatNumber: true,
            category: {
              select: {
                name: true,
                color: true
              }
            }
          }
        }
      }
    }),
    prisma.showSeat.count({ where })
  ]);

  return { data, total };
};

export const findShowSeatsByIds = async (showId, showSeatIds) => {
  return await prisma.showSeat.findMany({
    where: {
      showId,
      id: { in: showSeatIds }
    }
  });
};

export const bulkUpdateStatus = async (showId, showSeatIds, status) => {
  return await prisma.showSeat.updateMany({
    where: {
      showId,
      id: { in: showSeatIds }
    },
    data: { status }
  });
};
