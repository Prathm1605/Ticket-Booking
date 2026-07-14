import prisma from '../../../config/db.config.js';

export const createWaitlistEntry = async (userId, showId, seatCategoryId) => {
  return await prisma.waitlist.create({
    data: {
      userId,
      showId,
      seatCategoryId,
      status: 'WAITING'
    }
  });
};

export const deleteWaitlistEntry = async (id, userId) => {
  return await prisma.waitlist.deleteMany({
    where: {
      id,
      userId // enforce ownership
    }
  });
};

export const findCustomerWaitlist = async (userId, skip, limit) => {
  const [items, total] = await Promise.all([
    prisma.waitlist.findMany({
      where: { userId },
      include: {
        show: {
          include: {
            event: true,
            venue: true,
            hall: true
          }
        },
        category: true
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.waitlist.count({ where: { userId } })
  ]);
  
  return { items, total };
};

export const checkExistingEntry = async (userId, showId, seatCategoryId) => {
  return await prisma.waitlist.findFirst({
    where: {
      userId,
      showId,
      seatCategoryId,
      status: {
        in: ['WAITING', 'WAITLIST_OFFER']
      }
    }
  });
};

export const findEligibleWaitlistEntries = async (showId, seatCategoryId, limit = 1) => {
  // Finds customers waiting for this category, ordered by oldest first (FIFO)
  return await prisma.waitlist.findMany({
    where: {
      showId,
      seatCategoryId,
      status: 'WAITING'
    },
    orderBy: { createdAt: 'asc' },
    take: limit,
    include: {
      user: true,
      category: true,
      show: {
        include: { event: true }
      }
    }
  });
};

export const findCategoryAvailability = async (showId, seatCategoryId) => {
  // Checks if there are ANY available seats in this category for this show
  const availableSeatCount = await prisma.showSeat.count({
    where: {
      showId,
      seat: {
        seatCategoryId
      },
      status: 'AVAILABLE'
    }
  });
  
  return availableSeatCount > 0;
};

export const markWaitlistOffered = async (waitlistId) => {
  return await prisma.waitlist.update({
    where: { id: waitlistId },
    data: {
      status: 'WAITLIST_OFFER',
      offeredAt: new Date()
    }
  });
};

export const removeExpiredWaitlist = async () => {
  // Future enhancement placeholder
  // Cleanup waitlists that have been offered but not accepted after X hours
};
