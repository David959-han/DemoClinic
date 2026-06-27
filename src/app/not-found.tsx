import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-6">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
      <div className="relative z-10 text-center max-w-md">
        <div className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-purple/10 border border-purple/20">
          <span className="text-5xl font-black text-gradient">404</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-3">
          Sahifa topilmadi
        </h1>
        <p className="text-ink-muted text-base mb-8 leading-relaxed">
          Siz qidirgan sahifa mavjud emas yoki ko&apos;chirilgan bo&apos;lishi mumkin.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/uz"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-white"
            style={{ background: "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)" }}
          >
            Bosh sahifaga qaytish
          </Link>
          <Link
            href="/uz/dashboard"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-white border border-white/10 hover:border-purple/30 transition-colors"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
