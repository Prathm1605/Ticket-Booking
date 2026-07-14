import { Queue } from 'bullmq';
import Redis from 'ioredis';
import logger from '../../config/logger.config.js';

// We create a dedicated ioredis instance for BullMQ to avoid
// sharing connections with standard Redis commands (recommended by BullMQ)
const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null // BullMQ requires this specifically
});

export const HOLD_EXPIRATION_QUEUE_NAME = 'seat-hold-expiration';

export const holdExpirationQueue = new Queue(HOLD_EXPIRATION_QUEUE_NAME, {
  connection,
  defaultJobOptions: {
    attempts: process.env.BULLMQ_ATTEMPTS ? parseInt(process.env.BULLMQ_ATTEMPTS, 10) : 3,
    backoff: {
      type: 'exponential',
      delay: process.env.BULLMQ_BACKOFF_MS ? parseInt(process.env.BULLMQ_BACKOFF_MS, 10) : 2000
    },
    removeOnComplete: true,
    removeOnFail: 100 // Keep last 100 failed jobs for debugging
  }
});

holdExpirationQueue.on('error', (err) => {
  logger.error('Hold Expiration Queue Error', err);
});
