import prisma from '../../../config/db.config.js';

/**
 * Repository for interacting with the User and RefreshToken Prisma models.
 */

export const findUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email }
  });
};

export const findUserById = async (id) => {
  return await prisma.user.findUnique({
    where: { id }
  });
};

export const updateLastLogin = async (userId) => {
  return await prisma.user.update({
    where: { id: userId },
    data: { lastLogin: new Date() }
  });
};

/**
 * Stores the SHA-256 hashed refresh token in the database.
 */
export const createRefreshToken = async (userId, hashedToken, expiresAt) => {
  return await prisma.refreshToken.create({
    data: {
      userId,
      token: hashedToken,
      expiresAt
    }
  });
};

export const findRefreshToken = async (hashedToken) => {
  return await prisma.refreshToken.findUnique({
    where: { token: hashedToken },
    include: { user: true }
  });
};

export const deleteRefreshToken = async (hashedToken) => {
  return await prisma.refreshToken.deleteMany({
    where: { token: hashedToken }
  });
};

export const deleteAllRefreshTokens = async (userId) => {
  return await prisma.refreshToken.deleteMany({
    where: { userId }
  });
};
