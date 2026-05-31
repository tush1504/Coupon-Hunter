import { useQuery } from "@tanstack/react-query";
import { useAppStore } from "@/store/useAppStore";

export function useMenu(restaurantId) {
  const { selectedAddress } = useAppStore();

  return useQuery({
    queryKey: ['menu', restaurantId, selectedAddress?.id],
    enabled: !!selectedAddress && !!restaurantId,
    staleTime: 10 * 60 * 1000,
    queryFn: async () => {
      const res = await fetch(
        `/api/mcp/menu?restaurantId=${restaurantId}&addressId=${selectedAddress.id}`
      );

      if (!res.ok) throw new Error('Failed to fetch menu');

      return res.json();
    },
  });
}