import prisma from '../../../../config/db.config.js';
import AppError from '../../../../utils/AppError.js';
import { logAuditAction } from '../../../../shared/services/audit.service.js';

export const getUsers = async ({ page, limit, search, role, status, sortBy, sortOrder }) => {
  const skip = (page - 1) * limit;

  // Build where clause
  const where = {
    deletedAt: null, // Don't show hard/soft deleted users by default unless specified
  };

  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { phoneNumber: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (role) {
    where.role = role;
  }

  if (status !== undefined) {
    if (status === 'ACTIVE') where.isActive = true;
    if (status === 'SUSPENDED') where.isActive = false;
  }

  // Define allowed sort fields to prevent SQL injection or bad fields
  const allowedSortFields = ['createdAt', 'name', 'email', 'lastLogin'];
  const actualSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const actualSortOrder = sortOrder === 'asc' ? 'asc' : 'desc';

  const [users, total] = await Promise.all([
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
        role: true,
        isVerified: true,
        isActive: true,
        profileImage: true,
        lastLogin: true,
        createdAt: true,
      }
    }),
    prisma.user.count({ where })
  ]);

  return {
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    }
  };
};

export const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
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
          bookings: true,
          events: true, // Assuming this is events organized
          venues: true,
        }
      }
    }
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  return user;
};

export const updateUserStatus = async (id, isActive, adminId) => {
  const user = await prisma.user.findUnique({ where: { id } });
  
  if (!user) {
    throw new AppError('User not found', 404);
  }

  if (user.role === 'ADMIN') {
    throw new AppError('Cannot suspend another administrator', 403);
  }

  const updatedUser = await prisma.user.update({
    where: { id },
    data: { isActive },
    select: {
      id: true,
      name: true,
      email: true,
      isActive: true,
      role: true,
    }
  });

  // Log action
  await logAuditAction({
    userId: adminId,
    action: isActive ? 'USER_ACTIVATED' : 'USER_SUSPENDED',
    entityType: 'USER',
    entityId: id,
    details: { email: user.email, previousStatus: user.isActive, newStatus: isActive }
  });

  return updatedUser;
};

export const deleteUser = async (id, adminId) => {
  const user = await prisma.user.findUnique({ where: { id } });
  
  if (!user) {
    throw new AppError('User not found', 404);
  }

  if (user.role === 'ADMIN') {
    throw new AppError('Cannot delete another administrator', 403);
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
    action: 'USER_DELETED',
    entityType: 'USER',
    entityId: id,
    details: { email: user.email, type: 'SOFT_DELETE' }
  });
};
