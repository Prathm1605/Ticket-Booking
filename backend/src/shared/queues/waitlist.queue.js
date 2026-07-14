import { Queue } from 'bullmq';
import Redis from 'ioredis';
import logger from '../../config/logger.config.js';

const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null
});

export const WAITLIST_NOTIFICATION_QUEUE = 'waitlist-notifications';

export const waitlistQueue = new Queue(WAITLIST_NOTIFICATION_QUEUE, {
  connection,
  defaultJobOptions: {
    attempts: process.env.BULLMQ_ATTEMPTS ? parseInt(process.env.BULLMQ_ATTEMPTS, 10) : 3,
    backoff: {
      type: 'exponential',
      delay: process.env.BULLMQ_BACKOFF_MS ? parseInt(process.env.BULLMQ_BACKOFF_MS, 10) : 2000
    },
    removeOnComplete: true,
    removeOnFail: 100
  }
});

waitlistQueue.on('error', (err) => {
  logger.error('Waitlist Notification Queue Error', err);
});
