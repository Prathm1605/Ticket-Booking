import prisma from '../../../config/db.config.js';

export const createShow = async (data) => {
  return await prisma.show.create({ data });
};

export const findShowById = async (id) => {
  return await prisma.show.findFirst({
    where: { id, deletedAt: null },
    include: {
      event: { select: { organizerId: true } },
      venue: { select: { name: true } },
      hall: { select: { name: true } }
    }
  });
};

export const findShows = async (where, skip, take, orderBy) => {
  const [data, total] = await Promise.all([
    prisma.show.findMany({
      where: { ...where, deletedAt: null },
      skip,
      take,
      orderBy,
      include: {
        event: { select: { title: true } },
        venue: { select: { name: true } },
        hall: { select: { name: true } }
      }
    }),
    prisma.show.count({
      where: { ...where, deletedAt: null }
    })
  ]);
  return { data, total };
};

export const updateShow = async (id, data) => {
  return await prisma.show.update({
    where: { id },
    data
  });
};

export const updateStatus = async (id, status) => {
  return await prisma.show.update({
    where: { id },
    data: { status }
  });
};

export const softDeleteShow = async (id) => {
  return await prisma.show.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};

export const checkHallAvailability = async (hallId, startTime, endTime, excludeShowId = null) => {
  const where = {
    hallId,
    deletedAt: null,
    // A show is active and occupying the hall unless it's cancelled
    status: { not: 'CANCELLED' },
    AND: [
      { startTime: { lt: new Date(endTime) } },
      { endTime: { gt: new Date(startTime) } }
    ]
  };

  if (excludeShowId) {
    where.id = { not: excludeShowId };
  }

  return await prisma.show.findFirst({ where });
};

export const verifyEventAndOwnership = async (eventId, organizerId) => {
  return await prisma.event.findFirst({
    where: {
      id: eventId,
      organizerId,
      status: 'PUBLISHED',
      deletedAt: null
    }
  });
};

export const verifyVenueAndHall = async (venueId, hallId) => {
  return await prisma.hall.findFirst({
    where: {
      id: hallId,
      venueId,
      isActive: true,
      deletedAt: null,
      venue: {
        isActive: true,
        deletedAt: null
      }
    }
  });
};
