'use client';
import { Search, X } from 'lucide-react';
import { useDishSearch } from '@/hooks/useDishSearch';

export function DishSearch() {
  const { query, setQuery, isFetching } = useDishSearch();

  return (
    <div className="px-4 py-3">
      <div className="relative max-w-xl mx-auto">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a dish..."
          className="w-full pl-9 pr-10 py-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--border-active)] transition-colors text-sm"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
          >
            <X size={14} />
          </button>
        )}
        {isFetching && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="w-3 h-3 border-2 border-orange/40 border-t-orange rounded-full animate-spin" />
          </div>
        )}
      </div>
    </div>
  );
}
