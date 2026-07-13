import { PrismaClient } from '@prisma/client';

/**
 * Singleton Prisma Client instance
 * Prevents multiple instances in development due to hot reloading
 */
const prisma = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV === 'development') {
  globalThis.prisma = prisma;
}

export default prisma;
