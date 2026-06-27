"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Check, Zap, Star, Building } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";

const planIcons = [Zap, Star, Building];
const planPrices = ["$29", "$79", "$199"];
const planColors = [
  { text: "text-sky", border: "border-sky/20", bg: "bg-sky/5", btn: "border border-sky/40 text-sky hover:bg-sky/10", bodybg: "bg-ink-light/50", bodyBorder: "border-white/8" },
  { text: "text-white", border: "border-purple/50", bg: "gradient-purple", btn: "bg-white text-purple hover:bg-cream font-bold", bodybg: "bg-purple/90", bodyBorder: "border-purple/30" },
  { text: "text-amber-400", border: "border-amber-400/20", bg: "bg-amber-400/5", btn: "border border-amber-400/40 text-amber-400 hover:bg-amber-400/10", bodybg: "bg-ink-light/50", bodyBorder: "border-white/8" },
];
const featureCounts = [6, 9, 10];
const notIncludedCounts = [3, 2, 0];

export function PricingSection() {
  const t = useTranslations("pricing");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" ref={ref} className="py-24 bg-ink relative overflow-hidden">
      {/* Clinic atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.13,
            filter: 'grayscale(100%)',
            transform: 'scale(1.02)',
            transformOrigin: 'center center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink/60 via-ink/30 to-ink/60" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[160px] opacity-10 z-0"
        style={{ background: "radial-gradient(ellipse, #7C3AED 0%, #38BDF8 100%)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-400/15 text-amber-400 mb-4 border border-amber-400/20">
            {t("badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h2>
          <p className="text-cream-muted text-lg max-w-md mx-auto">{t("subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {planIcons.map((Icon, i) => {
            const c = planColors[i];
            const isPopular = i === 1;
            const fCount = featureCounts[i];
            const nCount = notIncludedCounts[i];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative rounded-3xl border ${c.border} overflow-hidden ${isPopular ? "md:-mt-4 md:mb-4" : ""}`}
              >
                {isPopular && (
                  <div className="absolute top-0 left-0 right-0 py-1.5 text-center text-xs font-black tracking-widest uppercase text-white bg-purple/80">
                    ⭐ {t("popular")}
                  </div>
                )}

                <div className={`p-7 ${isPopular ? "pt-10" : ""} ${c.bg}`}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-2xl ${isPopular ? "bg-white/20" : "bg-white/5"} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${c.text}`} />
                    </div>
                    <div>
                      <div className="font-bold text-lg text-white">{t(`plans.${i}.name`)}</div>
                      <div className={`text-xs ${isPopular ? "text-purple-pale/80" : "text-cream-muted"}`}>{t(`plans.${i}.desc`)}</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <span className="text-5xl font-extrabold text-white">{planPrices[i]}</span>
                    <span className={`text-sm ${isPopular ? "text-purple-pale/80" : "text-cream-muted"}`}>{t("period")}</span>
                  </div>

                  <MagneticButton className={`w-full py-3 rounded-2xl text-sm font-bold transition-all ${c.btn}`}>
                    <Link href="/login" className="block w-full text-center">
                      {t("getStarted")} →
                    </Link>
                  </MagneticButton>
                </div>

                <div className={`px-7 pb-7 ${isPopular ? "bg-purple/90" : "bg-ink-light/50"}`}>
                  <div className={`pt-6 border-t ${isPopular ? "border-white/15" : "border-white/8"}`}>
                    <p className={`text-xs font-semibold mb-4 ${isPopular ? "text-purple-pale" : "text-cream-muted"}`}>
                      {t("included")}
                    </p>
                    <ul className="space-y-2.5">
                      {Array.from({ length: fCount }, (_, j) => (
                        <li key={j} className="flex items-center gap-2.5 text-sm">
                          <Check className={`w-4 h-4 shrink-0 ${isPopular ? "text-purple-pale" : "text-emerald-400"}`} />
                          <span className={isPopular ? "text-purple-pale" : "text-cream-muted"}>
                            {t(`plans.${i}.features.${j}`)}
                          </span>
                        </li>
                      ))}
                      {Array.from({ length: nCount }, (_, j) => (
                        <li key={`n${j}`} className="flex items-center gap-2.5 text-sm opacity-40">
                          <span className="w-4 h-4 shrink-0 flex items-center justify-center text-xs">✕</span>
                          <span className="text-cream-muted line-through">{t(`plans.${i}.notIncluded.${j}`)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          className="text-center text-cream-muted text-sm mt-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          {t("bottomNote")}{" "}
          <span className="text-purple-light underline cursor-pointer">{t("contact")} →</span>
        </motion.p>
      </div>
    </section>
  );
}
