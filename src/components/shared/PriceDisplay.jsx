export function PriceDisplay({ original, effective, hasCoupon }) {
  return (
    <div className="flex items-baseline gap-2">
      {hasCoupon && (
        <span className="font-mono text-sm text-[var(--text-muted)] line-through">
          Rs.{original}
        </span>
      )}

      <span className="font-mono text-3xl font-bold text-savings">
        Rs.{effective}
      </span>
    </div>
  );
}