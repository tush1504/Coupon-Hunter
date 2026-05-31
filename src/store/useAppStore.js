import { create } from 'zustand';

const defaultFilters = {
  budget: null,
  vegOnly: false,
  minRating: 3.8,
  sortMode: 'cheapest',
  combosOnly: false,
};

export const useAppStore = create((set) => ({
  isAuthenticated: false,
  setAuth: () => set({ isAuthenticated: true }),
  clearAuth: () => set({ isAuthenticated: false }),

  selectedAddress: null,
  setAddress: (a) => set({ selectedAddress: a }),

  publicArea: '',
  setPublicArea: (s) => set({ publicArea: s }),

  filters: defaultFilters,
  setFilter: (key, val) => set((s) => ({ filters: { ...s.filters, [key]: val } })),
  resetFilters: () => set({ filters: defaultFilters }),

  exactPriceRestaurantId: null,
  setExactPriceTarget: (id) => set({ exactPriceRestaurantId: id }),

  shareDealData: null,
  setShareDealData: (d) => set({ shareDealData: d }),

  alertTargetRestaurantId: null,
  setAlertTarget: (id) => set({ alertTargetRestaurantId: id }),
}));