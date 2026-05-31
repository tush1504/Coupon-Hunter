import { useQuery } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';

export function useAddresses() {
  const { isAuthenticated } = useAppStore();
  return useQuery({
    queryKey: ['addresses'],
    enabled: isAuthenticated,
    staleTime: 10 * 60 * 1000,
    queryFn: async () => {
      const res = await fetch('/api/mcp/addresses');
      if (res.status === 401) throw new Error('UNAUTHENTICATED');
      if (!res.ok) throw new Error('Failed to fetch addresses');
      const data = await res.json();
      // Normalise: Swiggy may return an array directly or { addresses: [...] }
      return Array.isArray(data) ? data : (data.addresses ?? []);
    },
  });
}