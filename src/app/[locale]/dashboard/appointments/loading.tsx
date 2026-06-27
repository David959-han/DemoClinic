export default function AppointmentsLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="h-8 w-40 bg-white/8 rounded-xl" />
        <div className="h-10 w-36 bg-purple/30 rounded-xl" />
      </div>
      {/* Search bar + tab pills */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="h-11 flex-1 bg-ink-light border border-white/8 rounded-xl" />
        <div className="flex gap-1 bg-ink-light border border-white/8 rounded-xl p-1 h-11 w-72">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex-1 bg-white/5 rounded-lg" />
          ))}
        </div>
      </div>
      {/* Appointment card skeletons */}
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-2xl h-24 p-4">
            <div className="flex items-start gap-4 h-full">
              <div className="w-11 h-11 rounded-full bg-white/8 shrink-0" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-4 w-48 bg-white/8 rounded" />
                <div className="h-3 w-32 bg-white/5 rounded" />
                <div className="flex gap-3 mt-1">
                  <div className="h-3 w-24 bg-white/5 rounded" />
                  <div className="h-3 w-16 bg-white/5 rounded" />
                </div>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <div className="h-6 w-20 bg-white/5 rounded-full" />
                <div className="h-6 w-20 bg-white/5 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
