import { db } from './index.js';
import { alerts, sharedDeals } from './schema.js';
import { eq, and, gt } from 'drizzle-orm';
import { logger } from '@/lib/logger';

export const getAlertsByUserId = async (userId) => {
    logger.debug('db.queries', 'getAlertsByUserId', { userId });
    return db.select().from(alerts).where(eq(alerts.userId, userId));
};

export const createAlert = async (data) => {
    logger.info('db.queries', 'createAlert', { userId: data.userId, alertType: data.alertType });
    const [row] = await db.insert(alerts).values(data).returning();
    return row;
};

export const updateAlert = async (id, data) => {
    logger.info('db.queries', `updateAlert ${id}`, data);
    return db.update(alerts).set(data).where(eq(alerts.id, id));
};

export const deleteAlert = async (id, userId) => {
    logger.info('db.queries', `deleteAlert ${id}`);
    return db.delete(alerts).where(
        and(eq(alerts.id, id), eq(alerts.userId, userId))
    );
};

export const getAllActiveAlerts = async () => {
    logger.debug('db.queries', 'getAllActiveAlerts');
    return db.select().from(alerts).where(eq(alerts.isActive, true));
};

export const getSharedDeal = async (id) => {
    logger.debug('db.queries', `getSharedDeal ${id}`);
    const [row] = await db
        .select()
        .from(sharedDeals)
        .where(and(eq(sharedDeals.id, id), gt(sharedDeals.expiresAt, new Date())));
    return row ?? null;
};

export const createSharedDeal = async (data) => {
    logger.info('db.queries', 'createSharedDeal');
    return db.insert(sharedDeals).values(data);
};