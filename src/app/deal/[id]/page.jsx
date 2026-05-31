import { getSharedDeal } from '@/lib/db/queries';
import { SharedDealCard } from '@/components/cards/SharedDealCard';
import Link from 'next/link';

export default async function SharedDealPage({ params }) {
  const { id } = await params;
  const deal = await getSharedDeal(id);

  if (!deal) {
    return (
      <main className="min-h-screen flex items-center justify-center p-8">
        <div className="glass rounded-2xl p-8 max-w-sm text-center">
          <div className="text-4xl mb-4">⏰</div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            This deal has expired
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            Deals are only valid for 4 hours.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block text-sm font-semibold px-4 py-2 rounded-full text-white hover:opacity-90 transition-opacity"
            style={{ background: 'var(--grad-brand)' }}
          >
            Find today's deals
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <SharedDealCard deal={deal} />
    </main>
  );
}
