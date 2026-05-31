'use client';
import { Bell } from 'lucide-react';
import { AlertsList } from '@/components/sections/AlertsList';
import { DealAlertDrawer } from '@/components/drawers/DealAlertDrawer';
import { useAppStore } from '@/store/useAppStore';

export default function AlertsPage() {
  const { setAlertTarget } = useAppStore();

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-4 pt-8 pb-24">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">Your Deal Alerts</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Get notified when a deal matches your conditions
          </p>
        </div>
        <button
          onClick={() => setAlertTarget('new')}
          className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl text-white hover:opacity-90 transition-opacity"
          style={{ background: 'var(--grad-brand)' }}
        >
          <Bell size={14} />
          New Alert
        </button>
      </div>

      <AlertsList />
      <DealAlertDrawer />
    </main>
  );
}
