"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowRight, MessageCircle } from "lucide-react";

export function CtaSection() {
  const t = useTranslations("cta");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden bg-cream">
      {/* Clinic atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.07,
            filter: 'grayscale(100%) brightness(1.5) blur(1.5px)',
            transform: 'perspective(1200px) rotateX(-2deg) scale(1.06)',
            transformOrigin: 'center top',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/30 to-cream/70" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden text-center py-20 px-8"
          style={{
            background: "linear-gradient(135deg, #1C1C2E 0%, #2D1B69 50%, #1C1C2E 100%)",
            boxShadow: "0 40px 120px rgba(124,58,237,0.4)",
          }}
        >
          <motion.div className="absolute top-0 left-0 w-80 h-80 rounded-full blur-[100px] opacity-30"
            style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }}
            animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[100px] opacity-20"
            style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
            animate={{ scale: [1, 1.15, 1], x: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          />
          <div className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10">
            <motion.span
              className="inline-block px-4 py-2 rounded-full bg-purple/30 border border-purple/40 text-purple-light text-xs font-bold tracking-widest uppercase mb-8"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              🚀 {t("badge")}
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {t("title")}<br />
              <span className="text-gradient">{t("titleHighlight")}</span>
            </h2>
            <p className="text-cream-muted text-xl max-w-xl mx-auto mb-12 leading-relaxed">{t("subtitle")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <MagneticButton className="gradient-purple text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-purple flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <Link href="/login" className="flex items-center gap-2">
                  {t("primaryBtn")} <ArrowRight className="w-5 h-5" />
                </Link>
              </MagneticButton>
              <MagneticButton className="glass-dark border border-white/15 text-cream px-10 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:border-white/30 transition-colors">
                <MessageCircle className="w-5 h-5 text-sky" />
                {t("secondaryBtn")}
              </MagneticButton>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="text-cream-muted/70 text-sm">✓ {t(`trust${i}`)}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
