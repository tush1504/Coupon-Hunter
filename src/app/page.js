'use client';
import { Hero } from '@/components/sections/Hero';
import { PublicDealGrid } from '@/components/sections/PublicDealGrid';
import { Footer } from '@/components/layout/Footer';
import { useAppStore } from '@/store/useAppStore';

export default function HomePage() {
  const { publicArea, isAuthenticated } = useAppStore();

  return (
    <main className="min-h-screen">
      <Hero />
      {publicArea && <PublicDealGrid />}
      <Footer />

      {!isAuthenticated && publicArea && (
        <div className="fixed bottom-0 inset-x-0 p-4 bg-[var(--bg-surface)]/90 backdrop-blur-glass border-t border-[var(--border)] z-40">
          <div className="max-w-sm mx-auto flex items-center justify-between gap-4">
            <span className="text-sm text-[var(--text-secondary)]">
              See YOUR personalised deals →
            </span>
            <a
              href="/api/auth/login"
              className="text-sm font-semibold px-4 py-2 rounded-full text-white shrink-0 hover:opacity-90 transition-opacity"
              style={{ background: 'var(--grad-brand)' }}
            >
              Login with Swiggy
            </a>
          </div>
        </div>
      )}
    </main>
  );
}
