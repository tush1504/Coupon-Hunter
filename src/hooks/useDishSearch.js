'use client';

import { useQuery } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';
import { useState, useEffect } from 'react';

function useDebounce(val, ms) {
  const [dv, setDv] = useState(val);

  useEffect(() => {
    const t = setTimeout(() => setDv(val), ms);
    return () => clearTimeout(t);
  }, [val, ms]);

  return dv;
}

export function useDishSearch() {
  const { selectedAddress, filters } = useAppStore();
  const [query, setQuery] = useState('');
  const dq = useDebounce(query, 300);

  const result = useQuery({
    queryKey: ['dishSearch', dq, selectedAddress?.id, filters.vegOnly],
    enabled: !!selectedAddress && dq.length > 2,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const params = new URLSearchParams({
        query: dq,
        addressId: selectedAddress.id,
        ...(filters.vegOnly && { vegFilter: '1' }),
      });

      const res = await fetch(`/api/mcp/search?${params}`);

      if (!res.ok) throw new Error('Search failed');

      return res.json();
    },
  });

  return { query, setQuery, ...result };
}