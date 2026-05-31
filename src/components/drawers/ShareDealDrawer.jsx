'use client';
import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Check, Copy, Share2 } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import toast from 'react-hot-toast';

export function ShareDealDrawer() {
  const { shareDealData, setShareDealData } = useAppStore();
  const [shareUrl, setShareUrl] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [copied, setCopied]     = useState(false);

  const open = !!shareDealData;

  const handleShare = async () => {
    if (!shareDealData) return;
    setLoading(true);
    try {
      const res = await fetch('/api/shares', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          restaurantName: shareDealData.restaurantName,
          dishName:       shareDealData.itemName,
          menuPrice:      shareDealData.itemPrice,
          couponCode:     shareDealData.couponCode,
          couponDiscount: shareDealData.couponDiscount,
          effectivePrice: shareDealData.effectivePrice,
          area:           shareDealData.area,
        }),
      });
      const data = await res.json();
      setShareUrl(data.url);
    } catch {
      toast.error('Failed to create share link');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Link copied!');
  };

  const handleClose = () => {
    setShareDealData(null);
    setShareUrl(null);
    setCopied(false);
  };

  return (
    <Sheet open={open} onOpenChange={(o) => !o && handleClose()}>
      <SheetContent
        side="bottom"
        className="bg-[var(--bg-surface)] border-t border-[var(--border)] rounded-t-2xl"
      >
        <SheetHeader className="mb-4">
          <SheetTitle className="text-[var(--text-primary)] flex items-center gap-2">
            <Share2 size={18} /> Share this deal
          </SheetTitle>
        </SheetHeader>

        {shareDealData && (
          <div className="space-y-4">
            <div className="glass rounded-xl p-4">
              <p className="font-semibold text-[var(--text-primary)]">
                {shareDealData.restaurantName}
              </p>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{shareDealData.itemName}</p>
              <p className="font-mono font-bold text-savings text-xl mt-2">
                Rs.{shareDealData.effectivePrice}
              </p>
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              Share link expires in 4 hours. Recipient's coupons may differ.
            </p>

            {!shareUrl ? (
              <button
                onClick={handleShare}
                disabled={loading}
                className="w-full font-semibold text-white py-3 rounded-2xl disabled:opacity-50 hover:opacity-90 transition-opacity"
                style={{ background: 'var(--grad-brand)' }}
              >
                {loading ? 'Generating link...' : 'Create share link'}
              </button>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border)]">
                  <span className="text-sm text-[var(--text-secondary)] truncate flex-1">
                    {shareUrl}
                  </span>
                  <button onClick={handleCopy} className="shrink-0 text-[var(--text-muted)] hover:text-orange">
                    {copied ? <Check size={16} className="text-savings" /> : <Copy size={16} />}
                  </button>
                </div>
                <button
                  onClick={handleCopy}
                  className="w-full font-semibold text-white py-3 rounded-2xl hover:opacity-90 transition-opacity"
                  style={{ background: 'var(--grad-brand)' }}
                >
                  {copied ? '✓ Copied!' : 'Copy link'}
                </button>
              </div>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
