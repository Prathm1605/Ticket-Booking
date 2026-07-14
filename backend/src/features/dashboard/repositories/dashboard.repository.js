import prisma from '../../../config/db.config.js';

// --- SHARED HELPERS ---

const getOrganizerBookingFilter = (organizerId) => {
  if (!organizerId) return {};
  return {
    bookingSeats: {
      some: {
        showSeat: {
          show: {
            event: {
              organizerId
            }
          }
        }
      }
    }
  };
};

const getOrganizerEventFilter = (organizerId) => {
  if (!organizerId) return {};
  return { organizerId };
};

const getOrganizerShowFilter = (organizerId) => {
  if (!organizerId) return {};
  return {
    event: {
      organizerId
    }
  };
};

// --- DASHBOARD AGGREGATES ---

export const countUsersByRole = async (role) => {
  return await prisma.user.count({ where: { role } });
};

export const countEvents = async (organizerId = null, status = null) => {
  const where = { ...getOrganizerEventFilter(organizerId) };
  if (status) where.status = status;
  return await prisma.event.count({ where });
};

export const countShows = async (organizerId = null, upcoming = false) => {
  const where = { ...getOrganizerShowFilter(organizerId) };
  if (upcoming) {
    where.startTime = { gt: new Date() };
  }
  return await prisma.show.count({ where });
};

export const countVenues = async () => {
  return await prisma.venue.count();
};

export const countHalls = async () => {
  return await prisma.hall.count();
};

export const countBookingsByStatus = async (status, organizerId = null) => {
  return await prisma.booking.count({
    where: {
      status,
      ...getOrganizerBookingFilter(organizerId)
    }
  });
};

export const aggregateRevenue = async (organizerId = null) => {
  const result = await prisma.booking.aggregate({
    _sum: { totalAmount: true },
    where: {
      status: 'BOOKING_CONFIRMED',
      ...getOrganizerBookingFilter(organizerId)
    }
  });
  return result._sum.totalAmount ? Number(result._sum.totalAmount) : 0;
};

export const countTicketsValidated = async (organizerId = null) => {
  return await prisma.booking.count({
    where: {
      status: 'BOOKING_CONFIRMED',
      checkedInAt: { not: null },
      ...getOrganizerBookingFilter(organizerId)
    }
  });
};

export const getRecentBookings = async (limit = 5, organizerId = null) => {
  return await prisma.booking.findMany({
    where: getOrganizerBookingFilter(organizerId),
    orderBy: { createdAt: 'desc' },
    take: limit,
    select: {
      id: true,
      bookingReference: true,
      status: true,
      totalAmount: true,
      createdAt: true
    }
  });
};

export const countGeneratedShowSeats = async (organizerId = null) => {
  const where = {};
  if (organizerId) {
    where.show = { event: { organizerId } };
  }
  return await prisma.showSeat.count({ where });
};

export const countBookedShowSeats = async (organizerId = null) => {
  const where = { status: 'BOOKED' };
  if (organizerId) {
    where.show = { event: { organizerId } };
  }
  return await prisma.showSeat.count({ where });
};

// --- REPORTING DATASETS (PAGINATED) ---

export const getRevenueReport = async (filters, organizerId = null) => {
  const { fromDate, toDate, page, limit, sortBy, sortOrder } = filters;
  const skip = (page - 1) * limit;

  const where = {
    status: 'BOOKING_CONFIRMED',
    ...getOrganizerBookingFilter(organizerId),
    createdAt: {
      gte: fromDate,
      lte: toDate
    }
  };

  const [items, total] = await Promise.all([
    prisma.booking.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        user: { select: { name: true, email: true } },
        _count: { select: { bookingSeats: true } }
      }
    }),
    prisma.booking.count({ where })
  ]);

  return { items, total };
};

export const getBookingReport = async (filters, organizerId = null) => {
  const { fromDate, toDate, page, limit, sortBy, sortOrder, status, search } = filters;
  const skip = (page - 1) * limit;

  const where = {
    ...getOrganizerBookingFilter(organizerId),
    createdAt: {
      gte: fromDate,
      lte: toDate
    }
  };

  if (status) where.status = status;

  if (search) {
    where.OR = [
      { bookingReference: { contains: search, mode: 'insensitive' } },
      { user: { name: { contains: search, mode: 'insensitive' } } }
    ];
  }

  const [items, total] = await Promise.all([
    prisma.booking.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        user: { select: { name: true } },
        _count: { select: { bookingSeats: true } }
      }
    }),
    prisma.booking.count({ where })
  ]);

  return { items, total };
};

export const getEventReport = async (filters, organizerId = null) => {
  const { page, limit, sortBy, sortOrder, search } = filters;
  const skip = (page - 1) * limit;

  const where = { ...getOrganizerEventFilter(organizerId) };

  if (search) {
    where.title = { contains: search, mode: 'insensitive' };
  }

  const [items, total] = await Promise.all([
    prisma.event.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        shows: {
          include: {
            showSeats: true, // Needed for occupancy
            bookingSeats: {
              where: { booking: { status: 'BOOKING_CONFIRMED' } },
              include: { booking: { select: { totalAmount: true } } }
            }
          }
        }
      }
    }),
    prisma.event.count({ where })
  ]);

  return { items, total };
};

export const getShowReport = async (filters, organizerId = null) => {
  const { page, limit, sortBy, sortOrder, search } = filters;
  const skip = (page - 1) * limit;

  const where = { ...getOrganizerShowFilter(organizerId) };

  if (search) {
    where.OR = [
      { event: { title: { contains: search, mode: 'insensitive' } } },
      { venue: { name: { contains: search, mode: 'insensitive' } } },
      { hall: { name: { contains: search, mode: 'insensitive' } } }
    ];
  }

  const [items, total] = await Promise.all([
    prisma.show.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        event: { select: { title: true } },
        venue: { select: { name: true } },
        hall: { select: { name: true } },
        _count: { select: { showSeats: true } },
        showSeats: { where: { status: 'BOOKED' }, select: { id: true } }
      }
    }),
    prisma.show.count({ where })
  ]);

  return { items, total };
};
