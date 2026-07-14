import prisma from '../../../config/db.config.js';

export const createPricing = async (data) => {
  return await prisma.showPricing.create({
    data
  });
};

export const bulkCreatePricing = async (pricings) => {
  return await prisma.showPricing.createMany({
    data: pricings,
    skipDuplicates: false
  });
};

export const findPricingById = async (id) => {
  return await prisma.showPricing.findFirst({
    where: { id },
    include: {
      category: {
        select: { id: true, name: true }
      },
      show: {
        select: { id: true, eventId: true, status: true, event: { select: { organizerId: true } } }
      }
    }
  });
};

export const findPricingByCompositeKey = async (showId, seatCategoryId) => {
  return await prisma.showPricing.findUnique({
    where: {
      showId_seatCategoryId: {
        showId,
        seatCategoryId
      }
    }
  });
};

export const checkBulkCollisions = async (showId, categoryIds) => {
  return await prisma.showPricing.findFirst({
    where: {
      showId,
      seatCategoryId: { in: categoryIds }
    }
  });
};

export const paginatePricing = async (where, skip, take, orderBy) => {
  const [data, total] = await Promise.all([
    prisma.showPricing.findMany({
      where,
      skip,
      take,
      orderBy,
      include: {
        category: {
          select: { id: true, name: true }
        },
        show: {
          select: { id: true, startTime: true, status: true }
        }
      }
    }),
    prisma.showPricing.count({ where })
  ]);

  return { data, total };
};

export const updatePricing = async (id, price) => {
  return await prisma.showPricing.update({
    where: { id },
    data: { price }
  });
};

export const deletePricing = async (id) => {
  return await prisma.showPricing.delete({
    where: { id }
  });
};

// Extracted Show/Category helper verifications:
export const getShowDetailsForPricing = async (showId) => {
  return await prisma.show.findFirst({
    where: { id: showId },
    select: {
      id: true,
      status: true,
      event: {
        select: { organizerId: true }
      }
    }
  });
};
