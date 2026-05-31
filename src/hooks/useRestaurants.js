import { useQuery } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';

export function useRestaurants() {
  const { selectedAddress, filters } = useAppStore();

  return useQuery({
    queryKey: ['restaurants', selectedAddress?.id, filters.minRating],
    enabled: !!selectedAddress,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const res = await fetch(
        `/api/mcp/restaurants?addressId=${selectedAddress.id}&minRating=${filters.minRating}`
      );

      if (!res.ok) throw new Error('Failed to fetch restaurants');

      return res.json();
    },
  });
}