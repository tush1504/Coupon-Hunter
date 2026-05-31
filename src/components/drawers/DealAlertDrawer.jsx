'use client';
import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Bell } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useAlerts } from '@/hooks/useAlerts';
import { cn } from '@/lib/utils';

export function DealAlertDrawer() {
  const { alertTargetRestaurantId, setAlertTarget, selectedAddress } = useAppStore();
  const { create } = useAlerts();
  const open = !!alertTargetRestaurantId;

  const [alertType, setAlertType]         = useState('threshold');
  const [discountPct, setDiscountPct]     = useState(30);
  const [maxBudget, setMaxBudget]         = useState(200);
  const [channel, setChannel]             = useState('email');
  const [channelTarget, setChannelTarget] = useState('');

  const handleSave = async () => {
    if (!channelTarget || !selectedAddress) return;

    const condition =
      alertType === 'threshold'  ? { discountPct }  :
      alertType === 'budget'     ? { maxBudget }     :
      alertType === 'restaurant' ? { restaurantId: alertTargetRestaurantId } : {};

    await create.mutateAsync({
      addressId: selectedAddress.id,
      alertType,
      condition,
      channel,
      channelTarget,
    });
    setAlertTarget(null);
  };

  const typePills = [
    { key: 'threshold',  label: 'Discount %' },
    { key: 'budget',     label: 'Budget'     },
    { key: 'restaurant', label: 'Restaurant' },
    { key: 'dish',       label: 'Dish'       },
  ];

  return (
    <Sheet open={open} onOpenChange={(o) => !o && setAlertTarget(null)}>
      <SheetContent
        side="bottom"
        className="bg-[var(--bg-surface)] border-t border-[var(--border)] rounded-t-2xl"
      >
        <SheetHeader className="mb-4">
          <SheetTitle className="text-[var(--text-primary)] flex items-center gap-2">
            <Bell size={18} /> Set a Deal Alert
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-4">
          <div>
            <p className="text-xs text-[var(--text-muted)] mb-2">Alert type</p>
            <div className="flex gap-2 flex-wrap">
              {typePills.map(p => (
                <button
                  key={p.key}
                  onClick={() => setAlertType(p.key)}
                  className={cn(
                    'text-sm px-3 py-1.5 rounded-full border transition-all',
                    alertType === p.key
                      ? 'border-transparent text-white'
                      : 'glass border-[var(--border)] text-[var(--text-secondary)]',
                  )}
                  style={alertType === p.key ? { background: 'var(--grad-brand)' } : {}}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {alertType === 'threshold' && (
            <div>
              <label className="text-xs text-[var(--text-muted)] block mb-2">
                Alert me when discount is ≥ {discountPct}%
              </label>
              <input
                type="range" min={10} max={70} step={5}
                value={discountPct}
                onChange={(e) => setDiscountPct(parseInt(e.target.value))}
                className="w-full accent-orange"
              />
              <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1">
                <span>10%</span><span>70%</span>
              </div>
            </div>
          )}

          {alertType === 'budget' && (
            <div>
              <label className="text-xs text-[var(--text-muted)] block mb-2">
                Alert me when full meal is under Rs.{maxBudget}
              </label>
              <input
                type="range" min={50} max={500} step={25}
                value={maxBudget}
                onChange={(e) => setMaxBudget(parseInt(e.target.value))}
                className="w-full accent-orange"
              />
              <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1">
                <span>Rs.50</span><span>Rs.500</span>
              </div>
            </div>
          )}

          <div>
            <p className="text-xs text-[var(--text-muted)] mb-2">Notify me via</p>
            <div className="flex gap-2">
              {['email', 'telegram'].map(c => (
                <button
                  key={c}
                  onClick={() => setChannel(c)}
                  className={cn(
                    'text-sm px-4 py-2 rounded-full border capitalize transition-all',
                    channel === c
                      ? 'border-transparent text-white'
                      : 'glass border-[var(--border)] text-[var(--text-secondary)]',
                  )}
                  style={channel === c ? { background: 'var(--grad-brand)' } : {}}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <input
            type={channel === 'email' ? 'email' : 'text'}
            value={channelTarget}
            onChange={(e) => setChannelTarget(e.target.value)}
            placeholder={channel === 'email' ? 'your@email.com' : 'Telegram chat ID'}
            className="w-full px-4 py-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--border-active)] text-sm"
          />

          <button
            onClick={handleSave}
            disabled={!channelTarget || create.isPending}
            className="w-full font-semibold text-white py-3 rounded-2xl disabled:opacity-50 hover:opacity-90 transition-opacity"
            style={{ background: 'var(--grad-brand)' }}
          >
            {create.isPending ? 'Saving...' : 'Set Alert'}
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
