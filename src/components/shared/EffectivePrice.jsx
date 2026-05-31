export function EffectivePrice({ price, className = '' }) {
  return (
    <span className={`font-mono font-bold text-savings ${className}`}>
      Rs.{price}
    </span>
  );
}