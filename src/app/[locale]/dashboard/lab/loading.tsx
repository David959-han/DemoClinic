export default function LabLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-8 w-44 bg-white/8 rounded-xl mb-2" />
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-ink-light border border-white/8 rounded-2xl p-4 h-36" />
        ))}
      </div>
    </div>
  );
}
