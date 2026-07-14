import prisma from '../../../config/db.config.js';

export const createVenue = async (data) => {
  return await prisma.venue.create({
    data
  });
};

export const findVenueById = async (id) => {
  return await prisma.venue.findFirst({
    where: { 
      id,
      deletedAt: null
    }
  });
};

export const findVenueByUniqueComposite = async (name, address, city, state, country) => {
  return await prisma.venue.findFirst({
    where: {
      name,
      address,
      city,
      state,
      country,
      deletedAt: null
    }
  });
};

export const findVenues = async (where, skip, take, orderBy) => {
  const [venues, total] = await Promise.all([
    prisma.venue.findMany({
      where: { ...where, deletedAt: null },
      skip,
      take,
      orderBy
    }),
    prisma.venue.count({
      where: { ...where, deletedAt: null }
    })
  ]);

  return { venues, total };
};

export const updateVenue = async (id, data) => {
  return await prisma.venue.update({
    where: { id },
    data
  });
};

export const softDeleteVenue = async (id) => {
  return await prisma.venue.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
