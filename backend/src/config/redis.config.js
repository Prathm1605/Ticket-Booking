import Redis from 'ioredis';
import logger from './logger.config.js';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

const redisClient = new Redis(redisUrl, {
  retryStrategy: (times) => {
    logger.warn(`Redis reconnection attempt ${times}...`);
    return Math.min(times * 50, 2000);
  }
});

redisClient.on('error', (err) => {
  logger.error('Redis connection error', err);
});

redisClient.on('connect', () => {
  logger.info('Connected to Redis successfully');
});

export default redisClient;
