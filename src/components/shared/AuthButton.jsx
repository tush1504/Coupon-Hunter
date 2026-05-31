'use client';

import { useAppStore } from '@/store/useAppStore';

export function AuthButton() {
  const { isAuthenticated, clearAuth } = useAppStore();

  if (isAuthenticated) {
    return (
      <button
        onClick={async () => {
          await fetch('/api/auth/logout', { method: 'POST' });
          clearAuth();
          window.location.href = '/';
        }}
        className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
      >
        Sign out
      </button>
    );
  }

  return (
    <a
      href="/api/auth/login"
      className="text-sm font-semibold px-4 py-2 rounded-full text-white transition-opacity hover:opacity-90"
      style={{ background: 'var(--grad-brand)' }}
    >
      Login with Swiggy
    </a>
  );
}