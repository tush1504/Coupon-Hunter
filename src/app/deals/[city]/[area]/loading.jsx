import { SkeletonCard } from '@/components/cards/SkeletonCard';

export default function AreaLoading() {
  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <div className="shimmer h-9 w-64 rounded-xl mb-2" />
        <div className="shimmer h-5 w-40 rounded-lg mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    </main>
  );
}
