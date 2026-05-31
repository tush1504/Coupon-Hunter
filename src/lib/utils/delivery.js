export const estimateDeliveryFee = (distanceKm) => 
    distanceKm <= 1 ? 15 : distanceKm <= 3 ? 25 : distanceKm <= 5 ? 40 : 50;