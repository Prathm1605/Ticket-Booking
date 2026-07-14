import prisma from '../../../config/db.config.js';

/**
 * Helper to get the base query for bookable shows
 */
const getBookableShowsWhere = (cityFilter, dateFilter) => {
  const where = {
    deletedAt: null,
    status: { in: ['SCHEDULED', 'BOOKING_OPEN'] },
    startTime: { gt: new Date() },
    venue: {
      isActive: true,
      deletedAt: null
    },
    hall: {
      isActive: true,
      deletedAt: null
    }
  };

  if (cityFilter) {
    where.venue.city = { equals: cityFilter, mode: 'insensitive' };
  }

  if (dateFilter) {
    const startOfDay = new Date(dateFilter);
    startOfDay.setUTCHours(0, 0, 0, 0);
    const endOfDay = new Date(dateFilter);
    endOfDay.setUTCHours(23, 59, 59, 999);

    where.startTime = {
      ...where.startTime, // preserve gt: new Date()
      gte: startOfDay > new Date() ? startOfDay : new Date(),
      lte: endOfDay
    };
  }

  return where;
};

export const findPublicEvents = async (where, skip, take, orderBy) => {
  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where: { ...where, status: 'PUBLISHED', deletedAt: null },
      skip,
      take,
      orderBy,
      select: {
        id: true,
        title: true,
        posterUrl: true,
        genre: true,
        language: true,
        certificate: true,
        durationMinutes: true,
        createdAt: true
      }
    }),
    prisma.event.count({
      where: { ...where, status: 'PUBLISHED', deletedAt: null }
    })
  ]);
  return { events, total };
};

export const findEventDetails = async (eventId) => {
  return await prisma.event.findFirst({
    where: {
      id: eventId,
      status: 'PUBLISHED',
      deletedAt: null
    },
    select: {
      id: true,
      title: true,
      description: true,
      posterUrl: true,
      genre: true,
      language: true,
      certificate: true,
      durationMinutes: true
    }
  });
};

export const findFeaturedEvents = async (take) => {
  return await prisma.event.findMany({
    where: {
      status: 'PUBLISHED',
      deletedAt: null,
      shows: {
        some: getBookableShowsWhere()
      }
    },
    take,
    select: {
      id: true,
      title: true,
      posterUrl: true,
      genre: true,
      language: true,
      certificate: true,
      durationMinutes: true,
      createdAt: true
    }
  });
};

export const findBookableShowsForEvents = async (eventIds, cityFilter = null, dateFilter = null) => {
  return await prisma.show.findMany({
    where: {
      eventId: { in: eventIds },
      ...getBookableShowsWhere(cityFilter, dateFilter)
    },
    orderBy: { startTime: 'asc' },
    select: {
      id: true,
      eventId: true,
      startTime: true,
      status: true,
      venue: {
        select: {
          name: true,
          city: true,
          state: true,
          address: true
        }
      },
      hall: {
        select: { name: true }
      }
    }
  });
};

export const findStartingPriceForShows = async (showIds) => {
  if (!showIds || showIds.length === 0) return [];
  
  return await prisma.showPricing.findMany({
    where: {
      showId: { in: showIds }
    },
    select: {
      showId: true,
      price: true
    }
  });
};
