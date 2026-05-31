export function PastFavCard({ dishName, lastPaidPrice, todayPrice, restaurantName }) {
  const savings = lastPaidPrice - todayPrice;
  return (
    <div className="glass rounded-xl p-4 min-w-[180px] flex flex-col gap-2 shrink-0">
      <span className="text-xs font-semibold text-purple">YOUR FAV</span>
      <p className="text-sm font-semibold text-[var(--text-primary)] leading-tight">{dishName}</p>
      <p className="text-xs text-[var(--text-muted)]">{restaurantName}</p>
      <div className="border-t border-[var(--border)] pt-2">
        <p className="text-xs text-[var(--text-muted)]">You paid Rs.{lastPaidPrice} last time</p>
        <p className="font-mono font-bold text-savings text-base">Rs.{todayPrice} today</p>
        {savings > 0 && (
          <p className="text-xs text-savings mt-0.5">Save Rs.{savings} today 🎉</p>
        )}
      </div>
    </div>
  );
}
