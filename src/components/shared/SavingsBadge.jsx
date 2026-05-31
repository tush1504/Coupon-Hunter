export function SavingsBadge({ amount }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full text-white"
      style={{ background: 'var(--grad-savings)' }}
    >
      Save Rs.{amount}
    </span>
  );
}