export default function PharmacyLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-8 w-36 bg-white/8 rounded-xl mb-2" />
          <div className="h-4 w-28 bg-white/5 rounded-lg" />
        </div>
        <div className="h-10 w-36 bg-purple/30 rounded-xl" />
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-2xl p-4 h-20" />
        ))}
      </div>
      <div className="h-11 bg-ink-light border border-white/8 rounded-xl" />
      <div className="bg-ink-light/60 border border-white/8 rounded-2xl overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex gap-4 px-4 py-3 border-b border-white/4">
            <div className="w-32 h-4 bg-white/8 rounded" />
            <div className="w-24 h-4 bg-white/5 rounded" />
            <div className="w-16 h-4 bg-white/5 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
