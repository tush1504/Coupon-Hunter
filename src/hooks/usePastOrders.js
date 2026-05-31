import { useQuery } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';

export function usePastOrders() {
  const { isAuthenticated } = useAppStore();

  return useQuery({
    queryKey: ['pastOrders'],
    enabled: isAuthenticated,
    staleTime: 10 * 60 * 1000,
    queryFn: async () => {
      const res = await fetch('/api/mcp/orders');

      if (!res.ok) throw new Error('Failed to fetch orders');

      return res.json();
    },
  });
}