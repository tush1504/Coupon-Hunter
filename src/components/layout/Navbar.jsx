'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { AuthButton } from '@/components/shared/AuthButton';

export function Navbar() {
  const { isAuthenticated } = useAppStore();

  return (
    <header className="sticky top-0 z-50 h-16 flex items-center px-4 md:px-8 border-b border-[var(--border)] bg-[var(--bg-base)]/80 backdrop-blur-glass">
      <Link href="/" className="flex items-center gap-2 mr-auto">
        <span className="text-lg font-bold text-gradient">
          Coupon Hunt
        </span>

        <span className="hidden sm:inline text-xs text-[var(--text-muted)] border border-[var(--border)] px-1.5 py-0.5 rounded-full">
          Built for Swiggy
        </span>
      </Link>

      <nav className="flex items-center gap-3">
        {isAuthenticated && (
          <Link
            href="/alerts"
            className="p-2 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-orange hover:border-orange/40 transition-colors"
          >
            <Bell size={16} />
          </Link>
        )}

        <AuthButton />
      </nav>
    </header>
  );
}