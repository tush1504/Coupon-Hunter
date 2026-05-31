'use client';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

function Row({ label, value, valueClass = 'text-[var(--text-primary)]', icon }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="flex items-center gap-1 text-[var(--text-secondary)]">{icon}{label}</span>
      <span className={cn('font-mono', valueClass)}>{value}</span>
    </div>
  );
}

export function ExactPriceDrawer({
  open, onClose, restaurantName, itemName, restaurantId, status, cart, error,
}) {
  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="bottom"
        className="bg-[var(--bg-surface)] border-t border-[var(--border)] rounded-t-2xl md:rounded-2xl max-h-[85vh] overflow-y-auto"
      >
        <SheetHeader className="mb-4">
          <SheetTitle className="text-[var(--text-primary)]">
            {restaurantName ? `${restaurantName} — Exact Price` : 'Exact Price'}
          </SheetTitle>
        </SheetHeader>

        {status === 'simulating' && (
          <div className="space-y-3 animate-pulse">
            {[80, 60, 60, 40].map((w, i) => (
              <div key={i} className="shimmer rounded-lg h-5" style={{ width: `${w}%` }} />
            ))}
            <p className="text-xs text-[var(--text-muted)] mt-4 text-center">
              Calculating your exact price...
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="text-center py-8">
            <p className="text-[var(--danger)] text-sm">{error ?? 'Something went wrong.'}</p>
            <p className="text-xs text-[var(--text-muted)] mt-2">Your cart has been cleared.</p>
          </div>
        )}

        {status === 'success' && cart && (
          <div className="space-y-2">
            <Row label={itemName || 'Item'} value={`Rs.${cart.items[0]?.price ?? 0}`} />
            <Row label="Delivery fee" value={`Rs.${cart.deliveryFee}`} />
            <Row label="GST & charges" value={`Rs.${cart.gst}`} />
            {cart.surgeFee > 0 && (
              <Row
                label="Surge (peak hour)"
                value={`Rs.${cart.surgeFee}`}
                valueClass="text-yellow-500"
                icon={<AlertTriangle size={12} />}
              />
            )}
            <div className="border-t border-[var(--border)] my-3" />
            <Row label="Subtotal" value={`Rs.${cart.subtotal}`} />
            {cart.couponDiscount > 0 && (
              <Row
                label="Coupon applied"
                value={`-Rs.${cart.couponDiscount}`}
                valueClass="text-savings font-semibold"
              />
            )}
            <div className="border-t-2 border-[var(--border-active)] my-3" />
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg text-[var(--text-primary)]">YOU PAY</span>
              <span className="font-mono font-bold text-2xl text-savings">Rs.{cart.total}</span>
            </div>
            {cart.couponDiscount > 0 && (
              <div className="text-center text-xs text-savings py-1 rounded-lg bg-savings/10 mt-2">
                You save Rs.{cart.couponDiscount} 🎉
              </div>
            )}
            <a
              href={`https://www.swiggy.com/restaurants/${restaurantId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center font-semibold text-white py-3 rounded-2xl mt-4 hover:opacity-90 transition-opacity"
              style={{ background: 'var(--grad-brand)' }}
            >
              Open in Swiggy to order ↗
            </a>
            <p className="text-xs text-center text-[var(--text-muted)] mt-2">
              Cart was cleared and restored after this calculation.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
