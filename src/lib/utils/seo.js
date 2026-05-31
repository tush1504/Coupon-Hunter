const fmt = (s) =>
    s.charAt(0).toUpperCase() +
    s.slice(1).replace(/-/g, ' ');

export function generateAreaMetadata(city, area) {
    return {
        title: `Cheapest Food Deals in ${fmt(area)}, ${fmt(city)} | Swiggy Coupon Hunt`,
        description: `Find the cheapest restaurant deals in ${fmt(area)} right now. Real Swiggy prices ranked by value.`,
        openGraph: {
            title: `Best Deals in ${fmt(area)}, ${fmt(city)}`,
            description: `Cheapest meals in ${fmt(area)} with real Swiggy prices.`,
            images: ['/og-image.png'],
        },
    };
}