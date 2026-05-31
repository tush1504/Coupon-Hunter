'use client';

import { useState } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export function LocationPicker() {
  const { setPublicArea } = useAppStore();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    setLoading(true);

    try {
      setPublicArea(input.trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md">
      <div className="relative flex-1">
        <MapPin
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your area (e.g. Koramangala)"
          suppressHydrationWarning
          className="w-full pl-9 pr-4 py-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:outline-none focus:border-[var(--border-active)] transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={loading || !input.trim()}
        className="px-5 py-3 rounded-xl font-semibold text-white disabled:opacity-50 transition-opacity hover:opacity-90 whitespace-nowrap"
        style={{ background: 'var(--grad-brand)' }}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          'Show Deals'
        )}
      </button>
    </form>
  );
}