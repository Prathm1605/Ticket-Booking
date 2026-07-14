import { Worker } from 'bullmq';
import Redis from 'ioredis';
import prisma from '../../config/db.config.js';
import redisClient from '../../config/redis.config.js';
import { HOLD_EXPIRATION_QUEUE_NAME } from '../queues/hold-expiration.queue.js';
import { emitSeatReleased } from '../services/socket.service.js';
import { waitlistQueue } from '../queues/waitlist.queue.js';
import logger from '../../config/logger.config.js';

const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null
});

const HOLD_PREFIX = 'seat_hold:';
const USER_HOLDS_PREFIX = 'user_holds:';

const processExpiredHold = async (job) => {
  const { showId, userId, seatIds } = job.data;
  const executionTime = new Date().toISOString();

  // 1. Fetch current seat statuses from Postgres
  const showSeats = await prisma.showSeat.findMany({
    where: {
      id: { in: seatIds },
      showId
    },
    select: {
      id: true,
      status: true,
      seat: { select: { seatCategoryId: true } }
    }
  });

  const seatsToRelease = [];
  const categoriesToNotify = new Set();

  // 2. Validate Race Conditions & Idempotency
  for (const seatId of seatIds) {
    const seat = showSeats.find(s => s.id === seatId);

    // If the seat doesn't exist, skip
    if (!seat) continue;

    // If the seat is already BOOKED, skip (prevent race condition)
    if (seat.status === 'BOOKED') {
      logger.info(`[HOLD_SKIPPED] Seat ${seatId} is already BOOKED. Skipping release.`, { showId, seatId, userId });
      continue;
    }

    const holdKey = `${HOLD_PREFIX}${showId}:${seatId}`;
    const holdOwner = await redisClient.get(holdKey);

    // If hold doesn't exist anymore, or belongs to a different user, skip safely
    if (!holdOwner) {
      continue;
    }
    if (holdOwner !== userId) {
      continue;
    }

    seatsToRelease.push(seatId);
    categoriesToNotify.add(seat.seat.seatCategoryId);
  }

  // 3. Process the ones that are still validly held by this user
  if (seatsToRelease.length > 0) {
    // Delete Redis keys
    const keysToDelete = seatsToRelease.map(seatId => `${HOLD_PREFIX}${showId}:${seatId}`);
    await redisClient.del(...keysToDelete);

    // Remove from user index (sets)
    const userHoldsKey = `${USER_HOLDS_PREFIX}${userId}`;
    const userSetMembersToRemove = seatsToRelease.map(seatId => `${showId}:${seatId}`);
    await redisClient.srem(userHoldsKey, ...userSetMembersToRemove);

    // Emit Socket.IO Event
    emitSeatReleased(showId, seatsToRelease);

    logger.info(`[HOLD_EXPIRED] Released expired hold for user ${userId}`, {
      showId,
      seatIds: seatsToRelease,
      userId,
      executionTime
    });

    // 4. Trigger Waitlist Engine for the released categories
    for (const categoryId of categoriesToNotify) {
      await waitlistQueue.add('check-waitlist', {
        showId,
        seatCategoryId: categoryId,
        availableCount: 1 // Could be aggregated if needed
      });
    }
  }
};

export const holdExpirationWorker = new Worker(
  HOLD_EXPIRATION_QUEUE_NAME,
  processExpiredHold,
  { connection }
);

holdExpirationWorker.on('completed', () => {
  // Debug log can go here, but omitted to reduce noise
});

holdExpirationWorker.on('failed', (job, err) => {
  logger.error(`[HOLD_EXPIRATION_FAILED] Worker failed processing job ${job.id}: ${err.message}`, { err });
});
