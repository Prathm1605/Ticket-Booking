import prisma from '../../../config/db.config.js';

export const findActiveUserByEmail = async (email) => {
  return await prisma.user.findFirst({
    where: { 
      email,
      isActive: true,
      isVerified: true,
      deletedAt: null
    }
  });
};

export const findUserById = async (id) => {
  return await prisma.user.findFirst({
    where: { 
      id,
      deletedAt: null
    }
  });
};

export const updateUserPassword = async (id, passwordHash) => {
  return await prisma.user.update({
    where: { id },
    data: { passwordHash }
  });
};
