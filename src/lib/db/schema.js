import {
    pgTable,
    serial,
    text,
    integer,
    boolean,
    timestamp,
    jsonb,
} from 'drizzle-orm/pg-core';

export const alerts = pgTable('alerts', {
    id: serial('id').primaryKey(),
    userId: text('user_id').notNull(),
    accessToken: text('access_token').notNull(),
    tokenExpiresAt: timestamp('token_expires_at'),
    addressId: text('address_id').notNull(),
    alertType: text('alert_type').notNull(),
    condition: jsonb('condition').notNull(),
    channel: text('channel').notNull(),
    channelTarget: text('channel_target').notNull(),
    isActive: boolean('is_active').default(true),
    lastFiredAt: timestamp('last_fired_at'),
    createdAt: timestamp('created_at').defaultNow(),
});

export const sharedDeals = pgTable('shared_deals', {
    id: text('id').primaryKey(),
    restaurantName: text('restaurant_name').notNull(),
    dishName: text('dish_name').notNull(),
    menuPrice: integer('menu_price').notNull(),
    couponCode: text('coupon_code'),
    couponDiscount: integer('coupon_discount').notNull(),
    effectivePrice: integer('effective_price').notNull(),
    area: text('area').notNull(),
    sharedAt: timestamp('shared_at').defaultNow(),
    expiresAt: timestamp('expires_at').notNull(),
});