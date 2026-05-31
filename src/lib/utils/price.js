export { estimateDeliveryFee } from './delivery.js';

export const formatRupees = (n) => `Rs.${n.toLocaleString('en-IN')}`;

export const calcEffectivePrice = (price, discount) =>
  Math.max(0, price - discount);

export const compositeScore = (price, eta) => price + eta * 2;

export const pickBestCoupon = (coupons) =>
  coupons.filter(c => c.validForCOD).sort((a, b) => b.discount - a.discount)[0] ?? null;
