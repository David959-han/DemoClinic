export default function DoctorsLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header */}
      <div className="h-8 w-40 bg-white/8 rounded-xl" />
      {/* 4 stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-xl h-20" />
        ))}
      </div>
      {/* Search bar */}
      <div className="h-11 w-72 bg-ink-light border border-white/8 rounded-xl" />
      {/* Doctor card grid skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between">
              <div className="w-16 h-16 rounded-2xl bg-white/8" />
              <div className="h-6 w-20 bg-white/5 rounded-full" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-36 bg-white/8 rounded" />
              <div className="h-5 w-28 bg-white/5 rounded-full" />
            </div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, j) => (
                <div key={j} className="w-3.5 h-3.5 bg-white/5 rounded" />
              ))}
            </div>
            <div className="h-px bg-white/5" />
            <div className="h-9 bg-white/5 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
