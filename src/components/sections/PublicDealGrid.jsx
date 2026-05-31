'use client';
import { useRestaurants } from '@/hooks/useRestaurants';
import { useFilters } from '@/hooks/useFilters';
import { SkeletonCard } from '@/components/cards/SkeletonCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { FilterBar } from '@/components/filters/FilterBar';
import { useAppStore } from '@/store/useAppStore';
import { estimateDeliveryFee } from '@/lib/utils/delivery';
import { motion } from 'framer-motion';
import { staggerContainer, fadeUp } from '@/lib/animations';

export function PublicDealGrid({ area, city }) {
  const { data: restaurants, isLoading } = useRestaurants();
  const { resetFilters } = useAppStore();

  const publicDeals = (restaurants ?? []).map((r) => ({
    restaurantId:       r.id,
    restaurantName:     r.name,
    area:               area ?? r.area ?? '',
    city:               city ?? r.city ?? '',
    itemId:             '',
    itemName:           'Menu prices loading...',
    itemPrice:          0,
    isVeg:              false,
    availabilityStatus: r.availabilityStatus,
    couponCode:         null,
    couponDiscount:     0,
    effectivePrice:     0,
    estimatedDelivery:  estimateDeliveryFee(r.distanceKm),
    estimatedTotal:     estimateDeliveryFee(r.distanceKm),
    isCombo:            false,
    isPastFav:          false,
    etaMinutes:         r.etaMinutes,
    distanceKm:         r.distanceKm,
    rating:             r.rating,
  }));

  const filtered = useFilters(publicDeals);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4">
        <FilterBar />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4">
      <FilterBar />
      {filtered.length === 0 ? (
        <EmptyState message="No restaurants found" onReset={resetFilters} />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4"
        >
          {filtered.map((deal) => (
            <motion.div key={deal.restaurantId} variants={fadeUp}>
              <div className="glass rounded-2xl p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    {deal.restaurantName}
                  </h3>
                  <span className="text-sm text-[var(--text-secondary)]">⭐ {deal.rating}</span>
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  {deal.distanceKm}km · {deal.etaMinutes} min ETA
                </p>
                <div className="border-t border-[var(--border)] pt-3">
                  <div className="relative">
                    <div className="blur-sm select-none font-mono text-[var(--text-muted)]">
                      Rs.120 after FLAT80
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] px-2 py-1 rounded-full border border-[var(--border)]">
                        🔒 Login to unlock your deal
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
