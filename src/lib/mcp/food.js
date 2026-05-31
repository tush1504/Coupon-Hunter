import { mcpCall } from './client.js';
import { logger } from '../logger.js';

export const food = {
  getAddresses:      (t) =>
    mcpCall(t, 'get_addresses', {}),
  searchRestaurants: (t, addressId, query = '') => {
    logger.info('food.searchRestaurants', `addressId=${addressId} query="${query}"`);
    return mcpCall(t, 'search_restaurants', { addressId, query });
  },
  getMenu:           (t, restaurantId) => {
    logger.info('food.getMenu', `restaurantId=${restaurantId}`);
    return mcpCall(t, 'get_restaurant_menu', { restaurantId });
  },
  searchMenu:        (t, query, addressId, vegOnly = false) => {
    logger.info('food.searchMenu', `query="${query}" addressId=${addressId} vegOnly=${vegOnly}`);
    return mcpCall(t, 'search_menu', { query, addressId, ...(vegOnly && { vegFilter: 1 }) });
  },
  getCoupons:        (t, restaurantId, addressId) => {
    logger.info('food.getCoupons', `restaurantId=${restaurantId} addressId=${addressId}`);
    return mcpCall(t, 'fetch_food_coupons', { restaurantId, addressId });
  },
  getOrders:         (t) =>
    mcpCall(t, 'get_food_orders', {}),
  updateCart:        (t, restaurantId, itemId, qty) =>
    mcpCall(t, 'update_food_cart', { restaurantId, items: [{ itemId, quantity: qty }] }),
  applyCoupon:       (t, couponCode, addressId) =>
    mcpCall(t, 'apply_food_coupon', { couponCode, addressId }),
  getCart:           (t) =>
    mcpCall(t, 'get_food_cart', {}),
  flushCart:         (t) =>
    mcpCall(t, 'flush_food_cart', {}),
};
