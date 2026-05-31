export function CouponBadge({ code, discount }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-purple/15 text-purple border border-purple/30 font-mono">
      {code}
      <span className="text-savings">Rs.{discount}</span>
    </span>
  );
}