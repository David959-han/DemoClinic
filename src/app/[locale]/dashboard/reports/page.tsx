"use client";
import { motion } from "framer-motion";
import { BarChart2, TrendingUp, Users, Clock, Star, FileText, CheckCircle } from "lucide-react";
import { useTranslations } from "next-intl";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

const KPI_ICONS = [TrendingUp, Users, Clock, Star];
const KPI_VALUES = ["$42,000", "18%", "12 min", "4.8/5"];
const KPI_COLORS = [
  { text: "text-purple-light", bg: "bg-purple/10" },
  { text: "text-sky",         bg: "bg-sky/10" },
  { text: "text-amber-400",   bg: "bg-amber-400/10" },
  { text: "text-emerald-400", bg: "bg-emerald-400/10" },
];

const PLANNED_ICONS = [TrendingUp, Users, Users, FileText, BarChart2];

export default function ReportsPage() {
  const t = useTranslations("reports");

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
        <p className="text-ink-muted text-sm mt-1">{t("subtitle")}</p>
      </motion.div>

      {/* KPI placeholder cards */}
      <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => {
          const Icon = KPI_ICONS[i];
          const c = KPI_COLORS[i];
          return (
            <motion.div key={i} variants={item} className="bg-ink-light border border-white/8 rounded-2xl p-4 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-4.5 h-4.5 ${c.text}`} />
                </div>
                <p className="text-ink-muted text-xs leading-tight">{t(`kpi${i}`)}</p>
              </div>
              <p className={`text-2xl font-bold ${c.text}`}>{KPI_VALUES[i]}</p>
              {/* blur overlay */}
              <div className="absolute inset-0 backdrop-blur-[2px] bg-ink-light/60 flex items-center justify-center rounded-2xl">
                <span className="text-xs font-semibold text-ink-muted border border-white/10 px-3 py-1 rounded-full bg-white/5">
                  {t("comingSoon")}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Coming soon main card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-ink-light border border-white/8 rounded-2xl p-10 flex flex-col items-center text-center"
      >
        <div className="w-20 h-20 rounded-3xl bg-purple/10 border border-purple/20 flex items-center justify-center mb-5">
          <BarChart2 className="w-9 h-9 text-purple-light" />
        </div>
        <h2 className="text-white text-xl font-bold mb-2">{t("comingSoon")}</h2>
        <p className="text-ink-muted text-sm max-w-md leading-relaxed">{t("comingSoonDesc")}</p>

        {/* Progress bar decoration */}
        <div className="w-full max-w-xs mt-8 space-y-2">
          {[80, 60, 40].map((w, i) => (
            <div key={i} className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-purple/40 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${w}%` }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: "easeOut" }}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Planned reports list */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        <p className="text-ink-muted text-xs font-semibold uppercase tracking-wider mb-3 px-1">
          {t("comingSoon")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[0, 1, 2, 3, 4].map((i) => {
            const Icon = PLANNED_ICONS[i];
            return (
              <div key={i} className="flex items-center gap-3 bg-white/3 border border-white/6 rounded-xl px-4 py-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-ink-muted" />
                </div>
                <span className="text-sm text-ink-muted">{t(`planned${i}`)}</span>
                <CheckCircle className="w-4 h-4 text-white/10 ms-auto shrink-0" />
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
