'use client';
import { useState } from 'react';
import { MapPin, ChevronDown, Check, Loader2 } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useAddresses } from '@/hooks/useAddresses';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

export function AddressPicker() {
  const { selectedAddress, setAddress } = useAppStore();
  const { data: addresses, isLoading, isError } = useAddresses();
  const [open, setOpen] = useState(false);

  const handleSelect = (addr) => {
    setAddress(addr);
    setOpen(false);
  };

  const label = selectedAddress
    ? (selectedAddress.alias ?? selectedAddress.label ?? selectedAddress.flat ?? selectedAddress.landmark ?? 'Selected address')
    : 'Select address';

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all',
            'bg-[var(--bg-surface)] border-[var(--border)] text-[var(--text-secondary)]',
            'hover:border-[var(--border-active)] hover:text-[var(--text-primary)]',
            selectedAddress && 'border-orange/30 text-orange',
          )}
        >
          <MapPin size={14} className={selectedAddress ? 'text-orange' : ''} />
          <span className="max-w-[140px] truncate">{label}</span>
          <ChevronDown size={12} className="shrink-0 opacity-60" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-72 p-0 bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl shadow-xl"
      >
        <div className="px-3 pt-3 pb-1">
          <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
            Saved addresses
          </p>
        </div>

        {isLoading && (
          <div className="flex items-center gap-2 px-4 py-4 text-sm text-[var(--text-muted)]">
            <Loader2 size={14} className="animate-spin" />
            Loading addresses...
          </div>
        )}

        {isError && (
          <p className="px-4 py-3 text-sm text-[var(--danger)]">
            Failed to load addresses. Try refreshing.
          </p>
        )}

        {!isLoading && !isError && (!addresses || addresses.length === 0) && (
          <p className="px-4 py-4 text-sm text-[var(--text-muted)]">
            No saved addresses found on your Swiggy account.
          </p>
        )}

        <div className="py-1 max-h-64 overflow-y-auto">
          {addresses?.map((addr) => {
            const addrId = addr.id ?? addr.addressId ?? addr._id;
            const isSelected = selectedAddress?.id === addrId;
            const primaryLine = addr.alias ?? addr.label ?? addr.flat ?? 'Address';
            const secondaryLine = [addr.landmark, addr.area, addr.city]
              .filter(Boolean)
              .join(', ');

            return (
              <button
                key={addrId}
                onClick={() => handleSelect({ ...addr, id: addrId })}
                className={cn(
                  'w-full text-left flex items-start gap-3 px-3 py-2.5',
                  'hover:bg-[var(--bg-glass)] transition-colors',
                  isSelected && 'bg-orange/10',
                )}
              >
                <MapPin
                  size={14}
                  className={cn(
                    'mt-0.5 shrink-0',
                    isSelected ? 'text-orange' : 'text-[var(--text-muted)]',
                  )}
                />
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    'text-sm font-medium truncate',
                    isSelected ? 'text-orange' : 'text-[var(--text-primary)]',
                  )}>
                    {primaryLine}
                  </p>
                  {secondaryLine && (
                    <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                      {secondaryLine}
                    </p>
                  )}
                </div>
                {isSelected && (
                  <Check size={14} className="shrink-0 text-orange mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
