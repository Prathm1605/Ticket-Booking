import { holdExpirationQueue } from '../queues/hold-expiration.queue.js';
import logger from '../../config/logger.config.js';

/**
 * Schedule a new hold expiration job.
 * Ensures any existing job for this unique hold is removed first (for idempotency and extensions).
 * @param {string} showId 
 * @param {string} userId 
 * @param {string[]} seatIds 
 */
export const scheduleExpirationJob = async (showId, userId, seatIds) => {
  const jobId = `hold:${showId}:${userId}`;
  const delay = (process.env.HOLD_TTL_SECONDS ? parseInt(process.env.HOLD_TTL_SECONDS, 10) : 600) * 1000;

  try {
    // If a job already exists (e.g. extending a hold), remove it first
    await cancelExpirationJob(showId, userId);

    await holdExpirationQueue.add(
      'expire-hold',
      { showId, userId, seatIds },
      {
        jobId, // Deterministic Job ID to prevent duplicates
        delay
      }
    );

    logger.info(`[HOLD_JOB_CREATED] Scheduled hold expiration job for show ${showId} and user ${userId}`, {
      jobId,
      showId,
      userId,
      seatIds,
      delayMs: delay
    });
  } catch (error) {
    logger.error(`[HOLD_EXPIRATION_FAILED] Failed to schedule expiration job: ${error.message}`);
    throw error;
  }
};

/**
 * Cancel a scheduled hold expiration job.
 * Used when a customer completes a booking or manually releases seats.
 * @param {string} showId 
 * @param {string} userId 
 */
export const cancelExpirationJob = async (showId, userId) => {
  const jobId = `hold:${showId}:${userId}`;
  
  try {
    const job = await holdExpirationQueue.getJob(jobId);
    if (job) {
      await job.remove();
      logger.info(`[HOLD_JOB_CANCELLED] Cancelled expiration job for show ${showId} and user ${userId}`, { jobId });
    }
  } catch (error) {
    logger.error(`[HOLD_EXPIRATION_FAILED] Failed to cancel expiration job: ${error.message}`);
    // We don't throw here. If cancellation fails, the worker handles it idempotently anyway.
  }
};
