'use client';
import { useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { DealGrid } from '@/components/sections/DealGrid';
import { PastFavsStrip } from '@/components/sections/PastFavsStrip';
import { FilterBar } from '@/components/filters/FilterBar';
import { DishSearch } from '@/components/filters/DishSearch';
import { ExactPriceDrawer } from '@/components/drawers/ExactPriceDrawer';
import { ShareDealDrawer } from '@/components/drawers/ShareDealDrawer';
import { DealAlertDrawer } from '@/components/drawers/DealAlertDrawer';
import { AddressPicker } from '@/components/shared/AddressPicker';
import { useExactPrice } from '@/hooks/useExactPrice';
import { useAppStore } from '@/store/useAppStore';
import { useRestaurants } from '@/hooks/useRestaurants';
import { useAddresses } from '@/hooks/useAddresses';

export function DashboardClient() {
  const {
    setAuth,
    exactPriceRestaurantId, setExactPriceTarget,
    selectedAddress, setAddress,
  } = useAppStore();
  const exactPrice = useExactPrice();
  const { data: restaurants } = useRestaurants();
  const { data: addresses } = useAddresses();

  useEffect(() => { setAuth(); }, [setAuth]);

  // Auto-select first address if none chosen yet and addresses have loaded
  useEffect(() => {
    if (!selectedAddress && addresses?.length) {
      const first = addresses[0];
      setAddress({ ...first, id: first.id ?? first.addressId ?? first._id });
    }
  }, [addresses, selectedAddress, setAddress]);

  const targetRestaurant = restaurants?.find(
    (r) => r.id === exactPriceRestaurantId
  );

  return (
    <main className="min-h-screen pb-24">
      {/* Address bar — always visible at top of dashboard */}
      <div className="sticky top-16 z-20 bg-[var(--bg-base)]/90 backdrop-blur-sm border-b border-[var(--border)] px-4 py-2 flex items-center gap-3">
        <span className="text-xs text-[var(--text-muted)] shrink-0 hidden sm:block">
          Showing deals for
        </span>
        <AddressPicker />
        {selectedAddress && (
          <span className="text-xs text-[var(--text-muted)] truncate hidden md:block">
            {[selectedAddress.area, selectedAddress.city].filter(Boolean).join(', ')}
          </span>
        )}
      </div>

      {/* No-address empty state */}
      {!selectedAddress && (
        <div className="max-w-xl mx-auto px-4 pt-16 pb-4 text-center">
          <div className="glass rounded-2xl p-8 inline-flex flex-col items-center gap-4">
            <div className="p-3 rounded-full bg-orange/10">
              <MapPin size={28} className="text-orange" />
            </div>
            <div>
              <h2 className="font-semibold text-[var(--text-primary)]">
                Pick a delivery address
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1 max-w-xs">
                Select one of your saved Swiggy addresses above to see personalised deals and coupons near you.
              </p>
            </div>
          </div>
        </div>
      )}

      {selectedAddress && (
        <>
          <PastFavsStrip />
          <DishSearch />
          <FilterBar />
          <div className="mt-4">
            <DealGrid
              onExactPrice={(rId, itemId, coupon) => {
                setExactPriceTarget(rId);
                exactPrice.run(rId, itemId, coupon);
              }}
            />
          </div>
        </>
      )}

      <ExactPriceDrawer
        open={!!exactPriceRestaurantId}
        onClose={() => { setExactPriceTarget(null); exactPrice.reset(); }}
        restaurantName={targetRestaurant?.name ?? ''}
        itemName=""
        restaurantId={exactPriceRestaurantId ?? ''}
        status={exactPrice.status}
        cart={exactPrice.data}
        error={exactPrice.error}
      />
      <ShareDealDrawer />
      <DealAlertDrawer />
    </main>
  );
}
