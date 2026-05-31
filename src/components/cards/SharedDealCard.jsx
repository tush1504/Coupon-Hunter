import Link from 'next/link';

export function SharedDealCard({ deal }) {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div
        className="rounded-2xl p-6 text-white shadow-2xl"
        style={{ background: 'var(--grad-brand)' }}
      >
        <p className="text-sm text-white/70 mb-4">Someone found a deal for you</p>

        <div className="border-t border-white/20 pt-4 pb-4">
          <h2 className="text-2xl font-bold">{deal.restaurantName}</h2>
          <p className="text-white/70 text-sm mt-1">{deal.area}</p>

          <div className="mt-4">
            <p className="text-lg font-semibold">{deal.dishName}</p>
            <div className="flex items-baseline gap-2 mt-1">
              {deal.couponCode && (
                <span className="line-through text-white/50 font-mono">
                  Rs.{deal.menuPrice}
                </span>
              )}
              <span className="text-3xl font-bold font-mono">
                Rs.{deal.effectivePrice}
              </span>
            </div>
            {deal.couponCode && (
              <p className="text-sm text-white/80 mt-1">
                after <span className="font-mono font-semibold">{deal.couponCode}</span>
              </p>
            )}
            <div className="mt-2 inline-flex items-center gap-1 text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
              You save Rs.{deal.couponDiscount}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-4">
          <div className="flex items-start gap-2 text-xs text-white/60 mb-4">
            <span>ℹ️</span>
            <span>
              This coupon was available to the person who shared it.
              Your offer may differ.
            </span>
          </div>
          <Link
            href="/api/auth/login"
            className="block w-full text-center font-semibold py-3 rounded-xl bg-white text-[var(--purple)] hover:bg-white/90 transition-colors"
          >
            Log in to find YOUR deals near {deal.area}
          </Link>
        </div>
      </div>
    </div>
  );
}
