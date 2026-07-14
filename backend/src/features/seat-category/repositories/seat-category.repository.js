import prisma from '../../../config/db.config.js';

export const createCategory = async (data) => {
  return await prisma.seatCategory.create({
    data
  });
};

export const findCategoryById = async (id) => {
  return await prisma.seatCategory.findFirst({
    where: { 
      id,
      deletedAt: null
    }
  });
};

export const findCategoryByName = async (name) => {
  return await prisma.seatCategory.findFirst({
    where: {
      name
      // Note: We intentionally don't filter out deletedAt here because
      // deleted categories cannot be reused, preserving global uniqueness.
    }
  });
};

export const findMaxDisplayOrder = async () => {
  const result = await prisma.seatCategory.findFirst({
    orderBy: {
      displayOrder: 'desc'
    },
    select: {
      displayOrder: true
    }
  });
  
  return result ? result.displayOrder : 0;
};

export const findCategories = async (where, skip, take, orderBy) => {
  const [categories, total] = await Promise.all([
    prisma.seatCategory.findMany({
      where: { ...where, deletedAt: null },
      skip,
      take,
      orderBy
    }),
    prisma.seatCategory.count({
      where: { ...where, deletedAt: null }
    })
  ]);

  return { categories, total };
};

export const updateCategory = async (id, data) => {
  return await prisma.seatCategory.update({
    where: { id },
    data
  });
};

export const softDeleteCategory = async (id) => {
  return await prisma.seatCategory.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
