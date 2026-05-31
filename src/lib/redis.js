import { Redis } from 'ioredis';
import { logger } from '@/lib/logger';

const redis = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: 3,
    lazyConnect: true,
});

redis.on('error', (err) => logger.error('redis', 'Connection error', err.message));

export default redis;

export async function withCache(key, ttlSeconds, fetcher) {
    const cached = await redis.get(key);

    if (cached) {
        logger.debug('redis', `HIT ${key}`);
        return JSON.parse(cached);
    }

    logger.debug('redis', `MISS ${key}`);
    const value = await fetcher();

    await redis.setex(key, ttlSeconds, JSON.stringify(value));
    logger.debug('redis', `SET ${key} (${ttlSeconds}s)`);

    return value;
}