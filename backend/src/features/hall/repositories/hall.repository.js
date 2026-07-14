import prisma from '../../../config/db.config.js';

export const createHall = async (data) => {
  return await prisma.hall.create({
    data
  });
};

export const findHallById = async (id) => {
  return await prisma.hall.findFirst({
    where: { 
      id,
      deletedAt: null
    },
    include: {
      venue: true
    }
  });
};

export const findHallByNameAndVenue = async (name, venueId) => {
  return await prisma.hall.findFirst({
    where: {
      name,
      venueId,
      deletedAt: null
    }
  });
};

export const findHalls = async (where, skip, take, orderBy) => {
  const [halls, total] = await Promise.all([
    prisma.hall.findMany({
      where: { ...where, deletedAt: null },
      skip,
      take,
      orderBy,
      include: {
        venue: {
          select: { id: true, name: true, city: true }
        }
      }
    }),
    prisma.hall.count({
      where: { ...where, deletedAt: null }
    })
  ]);

  return { halls, total };
};

export const updateHall = async (id, data) => {
  return await prisma.hall.update({
    where: { id },
    data
  });
};

export const softDeleteHall = async (id) => {
  return await prisma.hall.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
