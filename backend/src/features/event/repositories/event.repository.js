import prisma from '../../../config/db.config.js';

export const createEvent = async (data) => {
  return await prisma.event.create({
    data
  });
};

export const findEventByIdAndOrganizer = async (id, organizerId) => {
  return await prisma.event.findFirst({
    where: { 
      id,
      organizerId,
      deletedAt: null
    }
  });
};

export const findEventById = async (id) => {
  return await prisma.event.findFirst({
    where: { 
      id,
      deletedAt: null
    }
  });
};

export const findEventByTitleAndOrganizer = async (title, organizerId) => {
  return await prisma.event.findFirst({
    where: {
      title: {
        equals: title,
        mode: 'insensitive'
      },
      organizerId,
      deletedAt: null
    }
  });
};

export const findEvents = async (where, skip, take, orderBy) => {
  const [data, total] = await Promise.all([
    prisma.event.findMany({
      where: { ...where, deletedAt: null },
      skip,
      take,
      orderBy
    }),
    prisma.event.count({
      where: { ...where, deletedAt: null }
    })
  ]);

  return { data, total };
};

export const updateEvent = async (id, data) => {
  return await prisma.event.update({
    where: { id },
    data
  });
};

export const updateStatus = async (id, status) => {
  return await prisma.event.update({
    where: { id },
    data: { status }
  });
};

export const softDeleteEvent = async (id) => {
  return await prisma.event.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
