export default function BillingLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="h-8 w-36 bg-white/8 rounded-xl" />
        <div className="h-10 w-36 bg-purple/30 rounded-xl" />
      </div>
      {/* 4 summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-xl p-4 space-y-2">
            <div className="w-8 h-8 bg-white/8 rounded-lg" />
            <div className="h-5 w-28 bg-white/8 rounded" />
            <div className="h-3 w-20 bg-white/5 rounded" />
          </div>
        ))}
      </div>
      {/* Tab pills */}
      <div className="flex gap-1 bg-ink-light border border-white/8 rounded-xl p-1 w-fit">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-7 w-20 bg-white/5 rounded-lg" />
        ))}
      </div>
      {/* Table rows */}
      <div className="bg-ink-light/50 border border-white/8 rounded-2xl overflow-hidden">
        <div className="border-b border-white/5 px-4 py-3 flex gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-3 w-20 bg-white/5 rounded" />
          ))}
        </div>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-4 border-b border-white/4">
            <div className="h-4 w-24 bg-white/8 rounded" />
            <div className="h-4 w-32 bg-white/8 rounded" />
            <div className="h-4 w-24 bg-white/5 rounded" />
            <div className="h-4 w-20 bg-white/5 rounded" />
            <div className="ml-auto h-6 w-20 bg-white/5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
