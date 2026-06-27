"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Users, Calendar, Stethoscope, CreditCard, Package, UserCog, PieChart, Brain, Bell, Building2, Lock, Microscope } from "lucide-react";

const coreIcons = [Users, Calendar, Stethoscope, CreditCard, Package, UserCog, PieChart, Brain];
const coreColors = [
  { text: "text-purple", bg: "bg-purple/15" },
  { text: "text-sky", bg: "bg-sky/15" },
  { text: "text-emerald-400", bg: "bg-emerald-400/15" },
  { text: "text-amber-400", bg: "bg-amber-400/15" },
  { text: "text-rose-400", bg: "bg-rose-400/15" },
  { text: "text-indigo-400", bg: "bg-indigo-400/15" },
  { text: "text-teal-400", bg: "bg-teal-400/15" },
  { text: "text-purple-light", bg: "bg-purple/15" },
];
const addonIcons = [Bell, Building2, Lock, Microscope];

export function ModulesSection() {
  const t = useTranslations("modules");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="modules" ref={ref} className="py-24 bg-ink relative overflow-hidden">
      {/* Clinic atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.13,
            filter: 'grayscale(100%)',
            transform: 'scale(1.02)',
            transformOrigin: 'center bottom',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-tl from-ink/60 via-ink/30 to-ink/60" />
      </div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[160px] opacity-10 z-0"
        style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-sky/15 text-sky mb-4 border border-sky/20">
            {t("badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span> {t("titleSuffix")}
          </h2>
          <p className="text-cream-muted text-lg max-w-xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {coreIcons.map((Icon, i) => {
            const c = coreColors[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group bg-ink-light/60 border border-white/8 rounded-2xl p-5 hover:border-white/20 hover:bg-ink-light transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-10 h-10 ${c.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${c.text}`} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1 leading-snug">{t(`items.${i}.label`)}</h3>
                <p className="text-cream-muted text-xs leading-relaxed">{t(`items.${i}.desc`)}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-white/8" />
          <span className="text-cream-muted text-xs font-semibold tracking-widest uppercase px-3">{t("addonsLabel")}</span>
          <div className="flex-1 h-px bg-white/8" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {addonIcons.map((Icon, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
              className="flex items-center gap-3 bg-white/4 border border-white/8 rounded-2xl p-4 hover:bg-white/8 transition-colors"
            >
              <div className="w-9 h-9 bg-purple/15 rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-4.5 h-4.5 text-purple-light" />
              </div>
              <div>
                <div className="text-white text-xs font-semibold">{t(`addons.${i}.label`)}</div>
                <div className="text-cream-muted text-[11px]">{t(`addons.${i}.desc`)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
