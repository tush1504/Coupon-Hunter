'use client';
import { Trash2, Bell, BellOff } from 'lucide-react';
import { useAlerts } from '@/hooks/useAlerts';
import { EmptyState } from '@/components/shared/EmptyState';
import { useAppStore } from '@/store/useAppStore';

export function AlertsList() {
  const { setAlertTarget } = useAppStore();
  const { data: alerts, isLoading, remove } = useAlerts();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="shimmer rounded-xl h-20" />
        ))}
      </div>
    );
  }

  if (!alerts?.length) {
    return (
      <EmptyState
        message="No alerts set"
        onReset={() => setAlertTarget('new')}
      />
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="glass rounded-xl p-4 flex items-start justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-orange/10 text-orange shrink-0">
              {alert.isActive ? <Bell size={16} /> : <BellOff size={16} />}
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)] capitalize">
                {alert.alertType} alert
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {alert.channel} · {alert.channelTarget}
              </p>
              {alert.lastFiredAt && (
                <p className="text-xs text-savings mt-1">
                  Last fired {new Date(alert.lastFiredAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={() => remove.mutate(alert.id)}
            className="text-[var(--text-muted)] hover:text-[var(--danger)] transition-colors shrink-0"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
