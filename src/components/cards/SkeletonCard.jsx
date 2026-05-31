export function SkeletonCard() {
  return (
    <div className="glass rounded-2xl p-5 flex flex-col gap-4 h-[280px]">
      <div className="flex gap-2">
        <div className="shimmer h-6 w-24 rounded-full" />
        <div className="shimmer h-6 w-20 rounded-full" />
      </div>
      <div className="space-y-2">
        <div className="shimmer h-5 w-3/4 rounded-lg" />
        <div className="shimmer h-4 w-1/2 rounded-lg" />
        <div className="shimmer h-4 w-2/3 rounded-lg" />
      </div>
      <div className="shimmer h-10 w-1/3 rounded-lg" />
      <div className="flex gap-2 mt-auto">
        <div className="shimmer h-9 flex-1 rounded-xl" />
        <div className="shimmer h-9 flex-1 rounded-xl" />
        <div className="shimmer h-9 w-9 rounded-xl" />
        <div className="shimmer h-9 w-9 rounded-xl" />
      </div>
    </div>
  );
}
