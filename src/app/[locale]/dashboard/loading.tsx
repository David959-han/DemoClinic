export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div>
          <div className="h-8 w-64 bg-white/8 rounded-xl mb-2" />
          <div className="h-4 w-40 bg-white/5 rounded-lg" />
        </div>
        <div className="h-8 w-20 bg-white/5 rounded-full" />
      </div>
      {/* 4 stat card skeletons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-2xl p-5 h-32" />
        ))}
      </div>
      {/* Content area skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 bg-ink-light border border-white/8 rounded-2xl h-64" />
        <div className="lg:col-span-2 bg-ink-light border border-white/8 rounded-2xl h-64" />
      </div>
    </div>
  );
}
