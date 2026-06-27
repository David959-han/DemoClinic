"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { TiltCard } from "@/components/ui/TiltCard";
import { UserPlus, CalendarCheck, Stethoscope, Receipt } from "lucide-react";

const icons = [UserPlus, CalendarCheck, Stethoscope, Receipt];
const colors = [
  { text: "text-purple", bg: "bg-purple/10", border: "border-purple/20", glow: "rgba(124,58,237,0.15)" },
  { text: "text-sky", bg: "bg-sky/10", border: "border-sky/20", glow: "rgba(56,189,248,0.15)" },
  { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20", glow: "rgba(52,211,153,0.15)" },
  { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20", glow: "rgba(251,191,36,0.15)" },
];

export function HowItWorksSection() {
  const t = useTranslations("howItWorks");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-cream relative overflow-hidden">
      {/* Subtle clinic background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 40%',
            opacity: 0.13,
            filter: 'grayscale(100%) brightness(1.3)',
            transform: 'scale(1.02)',
            transformOrigin: 'center top',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/45 via-cream/15 to-cream/45" />
      </div>
      <div className="absolute inset-0 z-0 opacity-30"
        style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(124,58,237,0.06) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(56,189,248,0.06) 0%, transparent 50%)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-purple/10 text-purple mb-4 border border-purple/20">
            {t("badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-ink mb-5">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          style={{ perspective: '1400px' }}
        >
          <div className="absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-purple/30 via-sky/30 to-amber-400/30 hidden lg:block" />
          {icons.map((Icon, i) => {
            const c = colors[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <TiltCard
                  className={`rounded-3xl border ${c.border} bg-white/80 backdrop-blur-sm p-6 text-center`}
                  glowColor={c.glow}
                >
                  <div className="relative z-10 flex flex-col items-center">
                    <div className={`w-20 h-20 rounded-3xl ${c.bg} border-2 ${c.border} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className={`w-9 h-9 ${c.text}`} />
                    </div>
                    <span className={`text-xs font-black tracking-widest ${c.text} mb-2 uppercase`}>{t(`steps.${i}.step`)}</span>
                    <h3 className="text-ink font-bold text-base mb-3 leading-snug">{t(`steps.${i}.title`)}</h3>
                    <p className="text-ink-muted text-sm leading-relaxed">{t(`steps.${i}.desc`)}</p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 bg-white border border-cream-dark rounded-2xl px-6 py-4 shadow-sm">
            <div className="flex -space-x-2">
              {["https://i.pravatar.cc/32?img=1", "https://i.pravatar.cc/32?img=2", "https://i.pravatar.cc/32?img=3"].map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
              ))}
            </div>
            <span className="text-ink text-sm font-medium">
              <span className="font-bold text-purple">{t("trustCount")}</span> {t("trustText")}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
