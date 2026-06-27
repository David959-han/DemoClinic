"use client";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Play, ArrowRight, Shield, Zap, Globe, Activity } from "lucide-react";

const floatingBadges = [
  { icon: Shield, label: "HIPAA Compliant", color: "text-sky", bg: "bg-sky/10 border-sky/20", x: "-left-4", y: "top-1/4" },
  { icon: Zap, label: "Real-time Updates", color: "text-purple-light", bg: "bg-purple/10 border-purple/20", x: "-right-4", y: "top-1/3" },
  { icon: Globe, label: "3 Languages", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20", x: "-left-8", y: "bottom-1/3" },
];

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink pt-20">
      {/* Clinic atmosphere background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.14,
            filter: 'grayscale(100%)',
            transform: 'scale(1.02)',
            transformOrigin: 'center bottom',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink/60" />
      </div>

      {/* Animated grid bg */}
      <div
        className="absolute inset-0 opacity-[0.06] z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Blobs */}
      <motion.div
        className="absolute top-1/4 left-1/6 w-[500px] h-[500px] rounded-full blur-[120px] opacity-30"
        style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/6 w-[400px] h-[400px] rounded-full blur-[100px] opacity-25"
        style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
        animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full blur-[80px] opacity-15"
        style={{ background: "radial-gradient(circle, #A78BFA, transparent)" }}
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-purple/30 bg-purple/10 backdrop-blur-sm mb-10"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple" />
          </span>
          <span className="text-purple-light text-sm font-semibold tracking-wide">{t("badge")}</span>
        </motion.div>

        {/* Title */}
        <div className="mb-8">
          {[t("title1"), t("title2"), t("title3"), t("title4")].map((word, i) => (
            <motion.span
              key={i}
              className={`inline-block mr-3 text-5xl md:text-7xl font-extrabold leading-tight tracking-tight ${
                i === 1 || i === 2 ? "text-gradient" : "text-white"
              }`}
              initial={{ opacity: 0, y: 50, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.215, 0.61, 0.355, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          className="text-cream-muted text-xl md:text-2xl max-w-2xl mx-auto mb-14 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          {t("subtitle")}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <MagneticButton className="gradient-purple text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-purple flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Link href="/login" className="flex items-center gap-2">
              {t("getStarted")} <ArrowRight className="w-5 h-5" />
            </Link>
          </MagneticButton>
          <MagneticButton className="glass-dark text-cream border border-white/10 px-8 py-4 rounded-2xl font-bold text-lg flex items-center gap-2 hover:border-purple/40 transition-colors">
            <Play className="w-5 h-5 text-purple-light" fill="currentColor" />
            {t("watchDemo")}
          </MagneticButton>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Floating badges */}
          {floatingBadges.map((badge, i) => (
            <motion.div
              key={i}
              className={`absolute z-20 hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-2xl border ${badge.bg} backdrop-blur-sm ${badge.x} ${badge.y}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
              transition={{ delay: 1.8 + i * 0.2, duration: 0.5, y: { repeat: Infinity, duration: 3 + i, ease: "easeInOut" } }}
            >
              <badge.icon className={`w-4 h-4 ${badge.color}`} />
              <span className={`text-xs font-semibold ${badge.color}`}>{badge.label}</span>
            </motion.div>
          ))}

          {/* Mock Dashboard */}
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            style={{ boxShadow: "0 0 80px rgba(124,58,237,0.3), 0 40px 80px rgba(0,0,0,0.5)" }}
          >
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-ink-light border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                <div className="w-3 h-3 rounded-full bg-green-400/70" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-ink/60 rounded-lg px-3 py-1.5 flex items-center gap-2">
                  <Shield className="w-3 h-3 text-sky" />
                  <span className="text-cream-muted text-xs">democlinic.vercel.app/uz/dashboard</span>
                </div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="bg-ink-light p-4 flex gap-3">
              {/* Sidebar */}
              <div className="w-14 bg-ink rounded-2xl p-2 flex flex-col items-center gap-3 shrink-0">
                <div className="w-8 h-8 gradient-purple rounded-xl flex items-center justify-center">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-8 h-8 rounded-xl ${i === 0 ? "bg-purple/30" : "bg-white/5"}`} />
                ))}
              </div>

              {/* Main */}
              <div className="flex-1 space-y-3 min-w-0">
                {/* Stat cards */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: t("todayPatients"), val: "248", color: "bg-purple/20 border-purple/20" },
                    { label: t("pendingAppts"), val: "32", color: "bg-sky/20 border-sky/20" },
                    { label: t("revenue"), val: "12.4M", color: "bg-emerald-400/20 border-emerald-400/20" },
                    { label: t("activeDoctors"), val: "8", color: "bg-amber-400/20 border-amber-400/20" },
                  ].map((s, i) => (
                    <div key={i} className={`rounded-xl border p-2 ${s.color}`}>
                      <div className="text-cream-muted text-[9px]">{s.label}</div>
                      <div className="text-white text-sm font-bold">{s.val}</div>
                    </div>
                  ))}
                </div>

                {/* Chart area */}
                <div className="bg-ink/50 rounded-2xl p-3 h-24 flex items-end gap-1">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm"
                      style={{
                        height: `${h}%`,
                        background: i === 11 ? "linear-gradient(to top, #7C3AED, #A78BFA)" : "rgba(124,58,237,0.25)",
                      }}
                    />
                  ))}
                </div>

                {/* Table rows */}
                <div className="space-y-1.5">
                  {[
                    { name: "Alisher K.", doctor: "Dr. Mahmudov", statusKey: "demoStatus0", color: "bg-sky/20 text-sky" },
                    { name: "Nodira H.", doctor: "Dr. Yusupova", statusKey: "demoStatus1", color: "bg-amber-400/20 text-amber-400" },
                    { name: "Sardor T.", doctor: "Dr. Rashidov", statusKey: "demoStatus2", color: "bg-emerald-400/20 text-emerald-400" },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center gap-2 bg-ink/40 rounded-xl px-3 py-2">
                      <div className="w-6 h-6 rounded-lg bg-purple/20 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-[10px] font-medium truncate">{row.name}</div>
                        <div className="text-cream-muted text-[9px] truncate">{row.doctor}</div>
                      </div>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${row.color}`}>{t(row.statusKey as Parameters<typeof t>[0])}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Glow under dashboard */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-purple/30 blur-3xl rounded-full" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-cream-muted text-xs tracking-widest uppercase">{t("scrollDown")}</span>
        <div className="w-5 h-9 border-2 border-white/20 rounded-full flex items-start justify-center pt-1.5">
          <motion.div
            className="w-1 h-1.5 bg-purple rounded-full"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
