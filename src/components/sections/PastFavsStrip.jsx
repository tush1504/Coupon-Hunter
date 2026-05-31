'use client';
import { motion } from 'framer-motion';
import { usePastOrders } from '@/hooks/usePastOrders';
import { PastFavCard } from '@/components/cards/PastFavCard';
import { useAppStore } from '@/store/useAppStore';

export function PastFavsStrip() {
  const { isAuthenticated } = useAppStore();
  const { data, isLoading } = usePastOrders();

  if (!isAuthenticated || isLoading || !data?.length) return null;

  return (
    <div className="py-4 px-4">
      <p className="text-xs text-[var(--text-muted)] mb-3 px-0.5">
        Based on what you usually order
      </p>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        {data.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <PastFavCard
              dishName={item.name}
              lastPaidPrice={item.price}
              todayPrice={item.todayPrice ?? item.price}
              restaurantName={item.restaurantName}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
