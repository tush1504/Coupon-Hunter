import { useQuery } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';

export function useCoupons(restaurantId) {
  const { isAuthenticated, selectedAddress } = useAppStore();

  return useQuery({
    queryKey: ['coupons', restaurantId, selectedAddress?.id],
    enabled: isAuthenticated && !!selectedAddress,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const res = await fetch(
        `/api/mcp/coupons?restaurantId=${restaurantId}&addressId=${selectedAddress.id}`
      );

      if (!res.ok) throw new Error('Failed to fetch coupons');

      return res.json();
    },
  });
}