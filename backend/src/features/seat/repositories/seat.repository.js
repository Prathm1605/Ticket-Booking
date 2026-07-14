import prisma from '../../../config/db.config.js';

export const bulkCreateSeats = async (seatsArray) => {
  return await prisma.seat.createMany({
    data: seatsArray,
    skipDuplicates: false // We want to catch duplicate collisions explicitly via our query beforehand
  });
};

export const createSeat = async (data) => {
  return await prisma.seat.create({
    data
  });
};

export const findSeatById = async (id) => {
  return await prisma.seat.findFirst({
    where: { id },
    include: {
      category: {
        select: { id: true, name: true, color: true }
      }
    }
  });
};

export const findSeatsByHallId = async (hallId, where, skip, take, orderBy) => {
  const [seats, total] = await Promise.all([
    prisma.seat.findMany({
      where: { hallId, ...where },
      skip,
      take,
      orderBy,
      include: {
        category: {
          select: { id: true, name: true, color: true, displayOrder: true }
        }
      }
    }),
    prisma.seat.count({
      where: { hallId, ...where }
    })
  ]);

  return { seats, total };
};

export const checkSeatCollisions = async (hallId, coordinates) => {
  // coordinates is an array of { rowIdentifier, seatNumber }
  // We can construct an OR query to find any existing overlap
  return await prisma.seat.findFirst({
    where: {
      hallId,
      OR: coordinates.map(c => ({
        rowIdentifier: c.rowIdentifier,
        seatNumber: c.seatNumber
      }))
    }
  });
};

export const findSeatByCoordinates = async (hallId, rowIdentifier, seatNumber) => {
  return await prisma.seat.findFirst({
    where: {
      hallId,
      rowIdentifier,
      seatNumber
    }
  });
};

export const updateSeat = async (id, data) => {
  return await prisma.seat.update({
    where: { id },
    data
  });
};

export const deleteSeat = async (id) => {
  return await prisma.seat.delete({
    where: { id }
  });
};
