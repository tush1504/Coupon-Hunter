'use client';
import { motion } from 'framer-motion';
import { Clock, Star, MapPin, Bell, Share2 } from 'lucide-react';
import { fadeUp } from '@/lib/animations';
import { CouponBadge } from '@/components/shared/CouponBadge';
import { TopDealTag } from '@/components/shared/TopDealTag';
import { ComboTag } from '@/components/shared/ComboTag';
import { PastFavTag } from '@/components/shared/PastFavTag';
import { cn } from '@/lib/utils';

export function RestaurantDealCard({
  deal, rank, index, isAuthenticated, onExactPrice, onShare, onSetAlert,
}) {
  const isClosed = deal.availabilityStatus === 'CLOSED';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.05 }}
      className={cn(
        'glass rounded-2xl p-5 flex flex-col gap-4',
        'transition-all duration-250',
        !isClosed && 'cursor-pointer hover:shadow-[var(--glow-card-hover)]',
        rank === 1 && 'border-orange/30',
        isClosed && 'opacity-40 pointer-events-none',
      )}
    >
      <div className="flex flex-wrap gap-2">
        {rank === 1 && <TopDealTag />}
        {deal.isCombo && <ComboTag />}
        {deal.isPastFav && <PastFavTag />}
      </div>

      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg text-[var(--text-primary)] leading-tight">
            {deal.restaurantName}
          </h3>
          <div className="flex items-center gap-1 text-sm text-[var(--text-secondary)] shrink-0">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span>{deal.rating}</span>
            <span>·</span>
            <MapPin size={12} />
            <span>{deal.distanceKm}km</span>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1 text-sm text-[var(--text-secondary)]">
          <Clock size={12} />
          <span>{deal.etaMinutes} min ETA</span>
          {deal.isPastFav && deal.pastFavPrice && (
            <span className="ml-auto text-xs text-[var(--text-muted)]">
              You paid Rs.{deal.pastFavPrice} before
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">{deal.itemName}</p>
      </div>

      <div className="border-t border-[var(--border)] pt-3">
        {isAuthenticated && deal.couponCode ? (
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono text-sm text-[var(--text-muted)] line-through">
              Rs.{deal.itemPrice}
            </span>
            <CouponBadge code={deal.couponCode} discount={deal.couponDiscount} />
          </div>
        ) : !isAuthenticated ? (
          <div className="relative">
            <div className="blur-sm select-none font-mono text-[var(--text-muted)]">
              Rs.{deal.itemPrice} · FLAT80
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] px-2 py-1 rounded-full border border-[var(--border)]">
                🔒 Login to unlock
              </span>
            </div>
          </div>
        ) : null}

        <div className="mt-2">
          <span className="font-mono text-3xl font-bold text-savings">
            Rs.{deal.effectivePrice}
          </span>
        </div>
        <div className="text-xs text-[var(--text-muted)] mt-1 font-mono">
          + ~Rs.{deal.estimatedDelivery} delivery · Est. total ~Rs.{deal.estimatedTotal}
        </div>
      </div>

      {!isClosed && (
        <div className="flex items-center gap-2 pt-1 border-t border-[var(--border)]">
          <button
            onClick={() => onExactPrice(deal.restaurantId, deal.itemId, deal.couponCode)}
            className="flex-1 text-xs font-medium px-3 py-2 rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:border-orange/40 hover:text-orange transition-colors"
          >
            See exact price
          </button>
          <a
            href={`https://www.swiggy.com/restaurants/${deal.restaurantId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-xs font-semibold px-3 py-2 rounded-xl text-center text-white"
            style={{ background: 'var(--grad-brand)' }}
          >
            Open in Swiggy ↗
          </a>
          <button
            onClick={() => onSetAlert(deal.restaurantId)}
            className="p-2 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-orange hover:border-orange/40 transition-colors"
          >
            <Bell size={14} />
          </button>
          <button
            onClick={() => onShare(deal)}
            className="p-2 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-purple hover:border-purple/40 transition-colors"
          >
            <Share2 size={14} />
          </button>
        </div>
      )}
    </motion.div>
  );
}
