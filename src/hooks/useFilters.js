import { useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { compositeScore } from '@/lib/utils/price';

export function useFilters(deals) {
  const { filters } = useAppStore();

  return useMemo(() => {
    return deals
      .filter((d) => {
        if (filters.budget !== null && d.effectivePrice > filters.budget) return false;
        if (filters.vegOnly && d.isVeg === false) return false;
        if (filters.combosOnly && !d.isCombo) return false;

        return true;
      })
      .sort((a, b) =>
        filters.sortMode === 'cheapest'
          ? a.effectivePrice - b.effectivePrice
          : compositeScore(a.effectivePrice, a.etaMinutes) -
            compositeScore(b.effectivePrice, b.etaMinutes)
      );
  }, [deals, filters]);
}