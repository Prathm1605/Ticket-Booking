import redisClient from '../../../config/redis.config.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import { emitSeatHeld, emitSeatReleased } from '../../../shared/services/socket.service.js';
import { scheduleExpirationJob, cancelExpirationJob } from '../../../shared/services/hold-expiration.service.js';

const HOLD_PREFIX = 'seat_hold:';
const USER_HOLDS_PREFIX = 'user_holds:';
const DEFAULT_TTL = process.env.SEAT_HOLD_TTL_SECONDS ? parseInt(process.env.SEAT_HOLD_TTL_SECONDS, 10) : 600;

export const holdSeats = async (userId, showId, seatIds, ttlSeconds = DEFAULT_TTL) => {
  // Using a pipeline to minimize roundtrips
  // We need to attempt to SET NX on all seats.
  // Because we want full atomicity and rollback if any fail, we could use a simple approach:
  // 1. Try to lock each one sequentially or via pipeline.
  // 2. Check results. If any failed to lock, release the ones we successfully locked.
  
  const pipeline = redisClient.pipeline();
  const keys = seatIds.map(seatId => `${HOLD_PREFIX}${showId}:${seatId}`);
  const payload = JSON.stringify({ userId, showId, expiresAt: new Date(Date.now() + ttlSeconds * 1000).toISOString() });

  // Add all SET NX EX commands to pipeline
  keys.forEach(key => {
    pipeline.set(key, payload, 'NX', 'EX', ttlSeconds);
  });

  const results = await pipeline.exec();
  
  const successfulLocks = [];
  let allSuccessful = true;

  for (let i = 0; i < results.length; i++) {
    const [err, res] = results[i];
    if (err || res !== 'OK') {
      allSuccessful = false;
    } else {
      successfulLocks.push(keys[i]);
    }
  }

  // Rollback if not all were successfully locked
  if (!allSuccessful) {
    if (successfulLocks.length > 0) {
      const rollbackPipeline = redisClient.pipeline();
      successfulLocks.forEach(key => rollbackPipeline.del(key));
      await rollbackPipeline.exec();
    }
    return false; // Atomicity failed, could not lock all requested seats
  }

  // If all were successfully locked, add them to the user's reverse index
  const reverseIndexKey = `${USER_HOLDS_PREFIX}${userId}`;
  const reverseIndexPipeline = redisClient.pipeline();
  successfulLocks.forEach(key => {
    reverseIndexPipeline.sadd(reverseIndexKey, key);
  });
  // Also expire the reverse index just in case, slightly longer than the hold ttl to allow lazy cleanup
  reverseIndexPipeline.expire(reverseIndexKey, ttlSeconds + 60);
  await reverseIndexPipeline.exec();

  await logAuditAction({
    userId,
    action: 'SEAT_HELD',
    entityType: 'Show',
    entityId: showId,
    details: { seatIds, ttlSeconds }
  });

  emitSeatHeld(showId, seatIds);

  // Module 24: Schedule the background expiration task
  await scheduleExpirationJob(showId, userId, seatIds);

  return true;
};

export const releaseSeats = async (userId, showId, seatIds) => {
  const keys = seatIds.map(seatId => `${HOLD_PREFIX}${showId}:${seatId}`);
  const reverseIndexKey = `${USER_HOLDS_PREFIX}${userId}`;

  // For security, only release if the user owns the lock
  const pipeline = redisClient.pipeline();
  keys.forEach(key => pipeline.get(key));
  const results = await pipeline.exec();

  const keysToDelete = [];
  for (let i = 0; i < results.length; i++) {
    const [err, val] = results[i];
    if (!err && val) {
      const payload = JSON.parse(val);
      if (payload.userId === userId) {
        keysToDelete.push(keys[i]);
      }
    }
  }

  if (keysToDelete.length > 0) {
    const delPipeline = redisClient.pipeline();
    delPipeline.del(...keysToDelete);
    delPipeline.srem(reverseIndexKey, ...keysToDelete);
    await delPipeline.exec();

    await logAuditAction({
      userId,
      action: 'SEAT_RELEASED',
      entityType: 'Show',
      entityId: showId,
      details: { seatIds }
    });

    emitSeatReleased(showId, seatIds);

    // Module 24: Cancel the background expiration task if manually released early
    await cancelExpirationJob(showId, userId);
  }
};

export const refreshHold = async (userId, showId, seatId, ttlSeconds = DEFAULT_TTL) => {
  const key = `${HOLD_PREFIX}${showId}:${seatId}`;
  
  const val = await redisClient.get(key);
  if (val) {
    const payload = JSON.parse(val);
    if (payload.userId === userId) {
      // Refresh TTL
      payload.expiresAt = new Date(Date.now() + ttlSeconds * 1000).toISOString();
      await redisClient.set(key, JSON.stringify(payload), 'EX', ttlSeconds);
      
      const reverseIndexKey = `${USER_HOLDS_PREFIX}${userId}`;
      await redisClient.expire(reverseIndexKey, ttlSeconds + 60);

      await logAuditAction({
        userId,
        action: 'SEAT_HOLD_REFRESHED',
        entityType: 'Show',
        entityId: showId,
        details: { seatId, ttlSeconds }
      });
      // Module 24: Cancel old job and schedule a new one with refreshed TTL
      await scheduleExpirationJob(showId, userId, [seatId]);

      return true;
    }
  }
  return false;
};

export const getUserHolds = async (userId) => {
  const reverseIndexKey = `${USER_HOLDS_PREFIX}${userId}`;
  const keys = await redisClient.smembers(reverseIndexKey);

  if (keys.length === 0) return [];

  const pipeline = redisClient.pipeline();
  keys.forEach(key => pipeline.get(key));
  const results = await pipeline.exec();

  const activeHolds = [];
  const expiredKeys = [];

  for (let i = 0; i < results.length; i++) {
    const [err, val] = results[i];
    const key = keys[i];
    if (err || !val) {
      // Key expired natively via TTL
      expiredKeys.push(key);
    } else {
      const payload = JSON.parse(val);
      if (payload.userId === userId) {
        activeHolds.push({ key, payload });
      } else {
        // Somehow owned by someone else now (edge case), remove from this user's index
        expiredKeys.push(key);
      }
    }
  }

  // Lazy cleanup
  if (expiredKeys.length > 0) {
    await redisClient.srem(reverseIndexKey, ...expiredKeys);
    
    // Log expired holds
    await logAuditAction({
      userId,
      action: 'SEAT_HOLD_EXPIRED',
      entityType: 'User',
      entityId: userId,
      details: { expiredKeys }
    });

    // Extract showId and group expired seatIds by showId to broadcast them correctly
    const releasesByShow = {};
    expiredKeys.forEach(key => {
      const parts = key.replace(HOLD_PREFIX, '').split(':');
      if (parts.length === 2) {
        const showId = parts[0];
        const seatId = parts[1];
        if (!releasesByShow[showId]) releasesByShow[showId] = [];
        releasesByShow[showId].push(seatId);
      }
    });

    Object.keys(releasesByShow).forEach(showId => {
      emitSeatReleased(showId, releasesByShow[showId]);
    });
  }

  return activeHolds;
};

export const getHoldStatus = async (showId, seatIds) => {
  const keys = seatIds.map(seatId => `${HOLD_PREFIX}${showId}:${seatId}`);
  if (keys.length === 0) return {};

  const pipeline = redisClient.pipeline();
  keys.forEach(key => pipeline.get(key));
  const results = await pipeline.exec();

  const holdStatus = {};
  for (let i = 0; i < results.length; i++) {
    const [err, val] = results[i];
    if (!err && val) {
      holdStatus[seatIds[i]] = JSON.parse(val);
    } else {
      holdStatus[seatIds[i]] = null;
    }
  }
  
  return holdStatus;
};
