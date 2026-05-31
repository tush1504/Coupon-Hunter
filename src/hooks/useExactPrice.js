'use client';

import { useState, useCallback } from 'react';

export function useExactPrice() {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const run = useCallback(async (restaurantId, itemId, couponCode) => {
    setStatus('simulating');
    setData(null);
    setError(null);

    try {
      const res = await fetch('/api/mcp/cart/exact-price', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ restaurantId, itemId, couponCode }),
      });

      if (!res.ok) throw new Error(await res.text());

      setData(await res.json());
      setStatus('success');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setData(null);
    setError(null);
  }, []);

  return { status, data, error, run, reset };
}