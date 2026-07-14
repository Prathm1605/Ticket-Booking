import { Worker } from 'bullmq';
import Redis from 'ioredis';
import { WAITLIST_NOTIFICATION_QUEUE } from '../queues/waitlist.queue.js';
import * as waitlistRepo from '../../features/waitlist/repositories/waitlist.repository.js';
import { sendNotification } from '../notifications/notification.service.js';
import { NotificationType } from '../notifications/notification.constants.js';
import logger from '../../config/logger.config.js';

const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null
});

const processWaitlistEvent = async (job) => {
  const { showId, seatCategoryId } = job.data;

  // 1. Verify seat availability still exists for this category
  const isAvailable = await waitlistRepo.findCategoryAvailability(showId, seatCategoryId);
  if (!isAvailable) {
    logger.info(`[WAITLIST_SKIPPED] No available seats in category ${seatCategoryId} for show ${showId}`);
    return;
  }

  // 2. Fetch eligible waitlist entries (FIFO, currently limited to 1)
  // If batch notifications are implemented in the future, limit could match availableCount
  const eligibleEntries = await waitlistRepo.findEligibleWaitlistEntries(showId, seatCategoryId, 1);
  if (eligibleEntries.length === 0) {
    return;
  }

  // 3. Process each eligible customer
  for (const entry of eligibleEntries) {
    try {
      // Mark as offered atomically to ensure idempotency
      // Even if this job runs twice, the status will no longer be 'WAITING'
      await waitlistRepo.markWaitlistOffered(entry.id);

      // Trigger Notification Framework
      const notificationData = {
        email: entry.user.email,
        phone: entry.user.phoneNumber,
        eventTitle: entry.show.event.title,
        categoryName: entry.category.name,
        showId: entry.show.id
      };

      // Sending asynchronously
      sendNotification(
        NotificationType.WAITLIST_OFFER,
        ['EMAIL'],
        notificationData,
        `waitlist_offer_${entry.id}` // Idempotency key
      ).catch(err => {
        logger.error(`[WAITLIST_NOTIFICATION_FAILED] Failed to send to ${entry.user.email}: ${err.message}`);
      });

      logger.info(`[WAITLIST_NOTIFICATION_SENT] Waitlist offer sent to user ${entry.userId} for waitlist ${entry.id}`);
    } catch (error) {
      logger.error(`[WAITLIST_PROCESS_ERROR] Error processing waitlist ${entry.id}: ${error.message}`);
    }
  }
};

export const waitlistWorker = new Worker(
  WAITLIST_NOTIFICATION_QUEUE,
  processWaitlistEvent,
  { connection }
);

waitlistWorker.on('failed', (job, err) => {
  logger.error(`[WAITLIST_WORKER_FAILED] Worker failed processing job ${job?.id}: ${err.message}`);
});
