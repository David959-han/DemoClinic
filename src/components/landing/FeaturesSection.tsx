"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { TiltCard } from "@/components/ui/TiltCard";
import { Users, CalendarDays, FileText, CreditCard, BarChart3, Globe } from "lucide-react";

const icons = [Users, CalendarDays, FileText, CreditCard, BarChart3, Globe];
const colors = [
  { text: "text-purple", bg: "bg-purple/10", border: "border-purple/20", glow: "rgba(124,58,237,0.2)" },
  { text: "text-sky", bg: "bg-sky/10", border: "border-sky/20", glow: "rgba(56,189,248,0.2)" },
  { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20", glow: "rgba(52,211,153,0.2)" },
  { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20", glow: "rgba(251,191,36,0.2)" },
  { text: "text-purple-light", bg: "bg-purple/10", border: "border-purple/20", glow: "rgba(167,139,250,0.2)" },
  { text: "text-sky", bg: "bg-sky/10", border: "border-sky/20", glow: "rgba(56,189,248,0.2)" },
];

export function FeaturesSection() {
  const t = useTranslations("features");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="py-24 bg-ink relative overflow-hidden">
      {/* Subtle clinic background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.13,
            filter: 'grayscale(100%)',
            transform: 'scale(1.02)',
            transformOrigin: 'center center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-ink/65 via-ink/35 to-ink/55" />
      </div>
      <div className="absolute inset-0 opacity-[0.035] z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-purple/20 text-purple-light mb-4 border border-purple/20">
            {t("badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h2>
          <p className="text-cream-muted text-lg max-w-xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {icons.map((Icon, i) => {
            const c = colors[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <TiltCard
                  className={`h-full rounded-2xl border ${c.border} bg-ink-light/60 backdrop-blur-sm p-6 overflow-hidden`}
                  glowColor={c.glow}
                >
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-5">
                      <div className={`w-12 h-12 rounded-2xl ${c.bg} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${c.text}`} />
                      </div>
                      <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${c.bg} ${c.text} border ${c.border}`}>
                        {t(`items.${i}.tag`)}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-3 leading-snug">{t(`items.${i}.title`)}</h3>
                    <p className="text-cream-muted text-sm leading-relaxed">{t(`items.${i}.desc`)}</p>
                    <div className={`mt-5 pt-4 border-t ${c.border} flex items-center gap-2`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${c.bg} inline-block`} />
                      <span className={`text-xs font-semibold ${c.text}`}>{t("learnMore")} →</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
