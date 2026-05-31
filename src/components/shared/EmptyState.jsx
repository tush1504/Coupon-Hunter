export function EmptyState({ message = 'No deals found', onReset }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-4">🍽️</div>

      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
        {message}
      </h3>

      <p className="text-sm text-[var(--text-muted)] mt-2 max-w-xs">
        Try widening your budget or turning off the veg filter.
      </p>

      {onReset && (
        <button
          onClick={onReset}
          className="mt-4 text-sm text-orange hover:underline"
        >
          Reset filters
        </button>
      )}
    </div>
  );
}