'use client';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

const PILLS = [
  {
    key: 'vegOnly',
    label: (f) => f.vegOnly ? '🥦 Veg only ✓' : '🥦 Veg',
    isActive: (f) => f.vegOnly,
    toggle: (f) => ({ vegOnly: !f.vegOnly }),
  },
  {
    key: 'combosOnly',
    label: (f) => f.combosOnly ? '🍱 Combos ✓' : '🍱 Combos',
    isActive: (f) => f.combosOnly,
    toggle: (f) => ({ combosOnly: !f.combosOnly }),
  },
  {
    key: 'sortMode',
    label: (f) => f.sortMode === 'fastest' ? '⚡ Fastest' : '💰 Cheapest',
    isActive: (f) => f.sortMode === 'fastest',
    toggle: (f) => ({ sortMode: f.sortMode === 'cheapest' ? 'fastest' : 'cheapest' }),
  },
];

const pillBase =
  'whitespace-nowrap text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200 shrink-0';
const pillInactive =
  'glass border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-active)]';

export function FilterBar() {
  const { filters, setFilter } = useAppStore();

  return (
    <div className="sticky top-16 z-10 py-3 bg-[var(--bg-base)]/80 backdrop-blur-glass">
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide px-4">
        <button
          className={cn(pillBase, filters.budget !== null
            ? 'border-transparent text-white'
            : pillInactive
          )}
          style={filters.budget !== null ? { background: 'var(--grad-brand)' } : {}}
          onClick={() => setFilter('budget', filters.budget !== null ? null : 200)}
        >
          💰 Budget{filters.budget ? `: Rs.${filters.budget}` : ''}
        </button>

        {PILLS.map(pill => (
          <button
            key={pill.key}
            onClick={() => {
              Object.entries(pill.toggle(filters)).forEach(([k, v]) => setFilter(k, v));
            }}
            className={cn(
              pillBase,
              pill.isActive(filters) ? 'border-transparent text-white' : pillInactive,
            )}
            style={pill.isActive(filters) ? { background: 'var(--grad-brand)' } : {}}
          >
            {pill.label(filters)}
          </button>
        ))}

        <button
          className={cn(
            pillBase,
            filters.minRating > 3.8 ? 'border-transparent text-white' : pillInactive,
          )}
          style={filters.minRating > 3.8 ? { background: 'var(--grad-brand)' } : {}}
          onClick={() => setFilter('minRating', filters.minRating > 3.8 ? 3.8 : 4.2)}
        >
          ⭐ {filters.minRating}+
        </button>
      </div>
    </div>
  );
}
