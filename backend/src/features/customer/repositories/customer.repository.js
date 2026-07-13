import prisma from '../../../config/db.config.js';

export const createCustomer = async (data) => {
  return await prisma.user.create({
    data: {
      ...data,
      role: 'CUSTOMER'
    }
  });
};

export const findCustomerByEmail = async (email) => {
  return await prisma.user.findFirst({
    where: { email } // Checking globally across all roles for uniqueness
  });
};

export const findCustomerByPhone = async (phoneNumber) => {
  return await prisma.user.findFirst({
    where: { phoneNumber } // Checking globally across all roles for uniqueness
  });
};

export const findCustomerById = async (id, includeDeleted = false) => {
  const where = { id, role: 'CUSTOMER' };
  if (!includeDeleted) {
    where.deletedAt = null;
  }
  
  return await prisma.user.findFirst({
    where
  });
};

export const updateCustomer = async (id, data) => {
  return await prisma.user.update({
    where: { id },
    data
  });
};

export const softDeleteCustomer = async (id) => {
  return await prisma.user.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};
