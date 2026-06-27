"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { TiltCard } from "@/components/ui/TiltCard";
import { Star, Quote } from "lucide-react";

const avatars = [
  "https://i.pravatar.cc/80?img=11",
  "https://i.pravatar.cc/80?img=5",
  "https://i.pravatar.cc/80?img=15",
];
const cardGlows = [
  "rgba(124,58,237,0.12)",
  "rgba(56,189,248,0.12)",
  "rgba(52,211,153,0.12)",
];

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-cream relative overflow-hidden">
      {/* Subtle clinic background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
            opacity: 0.12,
            filter: 'grayscale(100%) brightness(1.3)',
            transform: 'scale(1.02)',
            transformOrigin: 'center top',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/45 via-cream/15 to-cream/45" />
      </div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[300px] rounded-full blur-[120px] opacity-20 z-0"
        style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }} />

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
          <p className="text-ink-muted text-lg max-w-md mx-auto">{t("subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {avatars.map((avatar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <TiltCard
                className="h-full bg-white border border-cream-dark rounded-3xl p-7 overflow-hidden"
                glowColor={cardGlows[i]}
              >
                <div className="relative z-10">
                  <div className="absolute top-0 right-0 opacity-[0.07]">
                    <Quote className="w-16 h-16 text-purple" fill="currentColor" />
                  </div>
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-ink-muted text-sm leading-relaxed mb-6">
                    &ldquo;{t(`items.${i}.quote`)}&rdquo;
                  </p>
                  <span className="inline-block px-3 py-1 bg-purple/10 text-purple text-xs font-semibold rounded-full mb-5 border border-purple/20">
                    {t(`items.${i}.tag`)}
                  </span>
                  <div className="flex items-center gap-3 pt-4 border-t border-cream-dark">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={avatar}
                      alt={t(`items.${i}.name`)}
                      className="w-11 h-11 rounded-2xl object-cover border-2 border-cream-dark"
                    />
                    <div>
                      <div className="text-ink font-bold text-sm">{t(`items.${i}.name`)}</div>
                      <div className="text-ink-muted text-xs">{t(`items.${i}.role`)}</div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex flex-wrap justify-center gap-6 mt-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {["HIPAA Compliant", "GDPR Ready", "ISO 27001", "SOC 2 Type II"].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-ink-muted text-sm">
              <span className="w-5 h-5 rounded-full bg-emerald-400/20 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </span>
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
