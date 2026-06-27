export default function PatientsLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-8 w-40 bg-white/8 rounded-xl" />
        <div className="h-10 w-36 bg-purple/30 rounded-xl" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-xl h-20" />
        ))}
      </div>
      <div className="flex gap-3">
        <div className="h-11 flex-1 bg-ink-light border border-white/8 rounded-xl" />
        <div className="h-11 w-40 bg-ink-light border border-white/8 rounded-xl" />
      </div>
      <div className="bg-ink-light/50 border border-white/8 rounded-2xl overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-4 border-b border-white/4">
            <div className="w-9 h-9 rounded-full bg-white/8 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-40 bg-white/8 rounded" />
              <div className="h-3 w-28 bg-white/5 rounded" />
            </div>
            <div className="h-6 w-16 bg-white/5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
