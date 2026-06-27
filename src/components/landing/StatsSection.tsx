"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CounterNumber } from "@/components/ui/CounterNumber";
import { useTranslations } from "next-intl";
import { TrendingUp } from "lucide-react";

const statsData = [
  { target: 1250, suffix: "+", trendKey: "trend1", labelKey: "statsPatients" },
  { target: 48, suffix: "+", trendKey: "trend2", labelKey: "statsDoctors" },
  { target: 8500, suffix: "+", trendKey: "trend3", labelKey: "statsAppointments" },
  { target: 99.9, suffix: "%", trendKey: "trend4", labelKey: "statsUptime" },
];

export function StatsSection() {
  const t = useTranslations("stats");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-cream relative overflow-hidden">
      {/* Subtle clinic background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%',
            opacity: 0.13,
            filter: 'grayscale(100%) brightness(1.3)',
            transform: 'scale(1.02)',
            transformOrigin: 'center top',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/50 via-cream/20 to-cream/50" />
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple/40 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-purple/10 text-purple mb-4 border border-purple/20">
            {t("badge")}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink">{t("title")}</h2>
        </motion.div>

        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          style={{ perspective: '1200px' }}
        >
          {statsData.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative group bg-white rounded-3xl p-6 border border-cream-dark hover:border-purple/30 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute top-4 right-4 w-8 h-8 gradient-purple rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.04) 0%, transparent 60%)' }}
              />
              <div className="text-4xl md:text-5xl font-extrabold text-gradient mb-2">
                <CounterNumber target={stat.target} suffix={stat.suffix} />
              </div>
              <div className="text-ink font-semibold text-base mb-1">{t(stat.labelKey)}</div>
              <div className="text-sm text-ink-muted flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                {t(stat.trendKey)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
