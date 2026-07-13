import prisma from '../../../config/db.config.js';

/**
 * Repository for interacting with Organizer accounts.
 * Strict boundary: All operations here are scoped to role: 'ORGANIZER'.
 */

export const createOrganizer = async (data) => {
  return await prisma.user.create({
    data: {
      ...data,
      role: 'ORGANIZER'
    }
  });
};

export const findOrganizerByEmail = async (email) => {
  return await prisma.user.findFirst({
    where: { 
      email,
      // Note: We don't filter out deletedAt here because we want to enforce global email uniqueness
    }
  });
};

export const findOrganizerById = async (id, includeDeleted = false) => {
  const where = { id, role: 'ORGANIZER' };
  if (!includeDeleted) {
    where.deletedAt = null;
  }
  
  return await prisma.user.findFirst({
    where
  });
};

export const findOrganizers = async (filters, skip, take) => {
  const where = { role: 'ORGANIZER', deletedAt: null, ...filters };
  
  return await prisma.user.findMany({
    where,
    skip,
    take,
    orderBy: { createdAt: 'desc' }
  });
};

export const countOrganizers = async (filters) => {
  const where = { role: 'ORGANIZER', deletedAt: null, ...filters };
  
  return await prisma.user.count({ where });
};

export const updateOrganizer = async (id, data) => {
  return await prisma.user.update({
    where: { id },
    data
  });
};

export const softDeleteOrganizer = async (id) => {
  return await prisma.user.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
