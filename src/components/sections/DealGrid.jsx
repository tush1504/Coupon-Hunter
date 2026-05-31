'use client';
import { useRestaurants } from '@/hooks/useRestaurants';
import { useFilters } from '@/hooks/useFilters';
import { RestaurantDealCard } from '@/components/cards/RestaurantDealCard';
import { SkeletonCard } from '@/components/cards/SkeletonCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { useAppStore } from '@/store/useAppStore';
import { motion } from 'framer-motion';
import { staggerContainer } from '@/lib/animations';

export function DealGrid({ onExactPrice }) {
  const { isAuthenticated, setShareDealData, setAlertTarget, resetFilters } = useAppStore();
  const { data: restaurants, isLoading, isError } = useRestaurants();

  const rawDeals = restaurants ?? [];
  const filtered = useFilters(rawDeals);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        message="Failed to load deals"
        onReset={() => window.location.reload()}
      />
    );
  }

  if (filtered.length === 0) {
    return (
      <EmptyState
        message="No deals match your filters"
        onReset={resetFilters}
      />
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {filtered.map((deal, i) => (
        <RestaurantDealCard
          key={deal.restaurantId}
          deal={deal}
          rank={i + 1}
          index={i}
          isAuthenticated={isAuthenticated}
          onExactPrice={onExactPrice}
          onShare={(d) => setShareDealData(d)}
          onSetAlert={(id) => setAlertTarget(id)}
        />
      ))}
    </motion.div>
  );
}
