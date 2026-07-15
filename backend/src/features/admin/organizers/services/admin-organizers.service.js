import prisma from '../../../../config/db.config.js';
import AppError from '../../../../utils/AppError.js';
import { logAuditAction } from '../../../../shared/services/audit.service.js';

export const getOrganizers = async ({ page, limit, search, status, sortBy, sortOrder }) => {
  const skip = (page - 1) * limit;

  // Build where clause - strictly organizers
  const where = {
    role: 'ORGANIZER',
    deletedAt: null,
  };

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { phoneNumber: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (status !== undefined) {
    if (status === 'ACTIVE') where.isActive = true;
    if (status === 'SUSPENDED') where.isActive = false;
  }

  const allowedSortFields = ['createdAt', 'name', 'email', 'lastLogin'];
  const actualSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const actualSortOrder = sortOrder === 'asc' ? 'asc' : 'desc';

  const [organizers, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        [actualSortBy]: actualSortOrder,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phoneNumber: true,
        isVerified: true,
        isActive: true,
        profileImage: true,
        lastLogin: true,
        createdAt: true,
        _count: {
          select: {
            events: true, // Events organized by this user
            venues: true, // Venues managed by this user
          }
        }
      }
    }),
    prisma.user.count({ where })
  ]);

  return {
    organizers,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    }
  };
};

export const getOrganizerById = async (id) => {
  const organizer = await prisma.user.findFirst({
    where: { 
      id,
      role: 'ORGANIZER'
    },
    select: {
      id: true,
      name: true,
      email: true,
      phoneNumber: true,
      role: true,
      isVerified: true,
      isActive: true,
      profileImage: true,
      lastLogin: true,
      createdAt: true,
      updatedAt: true,
      deletedAt: true,
      _count: {
        select: {
          events: true,
          venues: true,
        }
      }
    }
  });

  if (!organizer) {
    throw new AppError('Organizer not found', 404);
  }

  return organizer;
};

export const updateOrganizerStatus = async (id, isActive, adminId) => {
  const organizer = await prisma.user.findFirst({ 
    where: { id, role: 'ORGANIZER' } 
  });
  
  if (!organizer) {
    throw new AppError('Organizer not found', 404);
  }

  const updatedOrganizer = await prisma.user.update({
    where: { id },
    data: { isActive },
    select: {
      id: true,
      name: true,
      email: true,
      isActive: true,
    }
  });

  // Log action
  await logAuditAction({
    userId: adminId,
    action: isActive ? 'ORGANIZER_ACTIVATED' : 'ORGANIZER_SUSPENDED',
    entityType: 'ORGANIZER',
    entityId: id,
    details: { email: organizer.email, previousStatus: organizer.isActive, newStatus: isActive }
  });

  return updatedOrganizer;
};

export const deleteOrganizer = async (id, adminId) => {
  const organizer = await prisma.user.findFirst({ 
    where: { id, role: 'ORGANIZER' } 
  });
  
  if (!organizer) {
    throw new AppError('Organizer not found', 404);
  }

  await prisma.user.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      isActive: false, // Automatically suspend them
    }
  });

  // Log action
  await logAuditAction({
    userId: adminId,
    action: 'ORGANIZER_DELETED',
    entityType: 'ORGANIZER',
    entityId: id,
    details: { email: organizer.email, type: 'SOFT_DELETE' }
  });
};
