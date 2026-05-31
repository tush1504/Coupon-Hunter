import { Queue } from 'bullmq';
import { Redis } from 'ioredis';
import { logger } from '@/lib/logger';

const connection = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: null,
});

export const alertsQueue = new Queue('deal-alerts', {
    connection,
});

export const scheduleAlertCheck = (alertId) => {
    logger.info('queue', `scheduleAlertCheck ${alertId}`);
    return alertsQueue.add('check', { alertId }, {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 5000,
        },
    });
};