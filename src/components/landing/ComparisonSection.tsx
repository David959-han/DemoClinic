"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { X, Check, ArrowRight } from "lucide-react";

export function ComparisonSection() {
  const t = useTranslations("comparison");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const beforeItems = Array.from({ length: 6 }, (_, i) => t(`beforeItems.${i}`));
  const afterItems = Array.from({ length: 6 }, (_, i) => t(`afterItems.${i}`));

  return (
    <section ref={ref} className="py-24 bg-cream relative overflow-hidden">
      {/* Clinic atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-[-5%] w-[110%] h-[110%]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.12,
            filter: 'grayscale(100%) brightness(1.3)',
            transform: 'scale(1.02)',
            transformOrigin: 'center top',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cream/45 via-cream/15 to-cream/45" />
      </div>
      <div className="absolute inset-0 z-0 opacity-40"
        style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 60%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-purple/10 text-purple mb-4 border border-purple/20">
            {t("badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-ink mb-4">
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-lg mx-auto">{t("subtitle")}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl border border-cream-dark">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 border-b md:border-b-0 md:border-r border-cream-dark"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center border border-red-100">
                <X className="w-4.5 h-4.5 text-red-400" />
              </div>
              <h3 className="font-bold text-ink text-lg">{t("before")}</h3>
            </div>
            <ul className="space-y-3.5">
              {beforeItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                  className="flex items-start gap-3 text-sm text-ink-muted"
                >
                  <span className="w-5 h-5 rounded-full bg-red-50 border border-red-100 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-red-400" />
                  </span>
                  <span className="line-through decoration-red-300">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-ink p-8 relative"
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] opacity-20"
              style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }} />
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="w-9 h-9 rounded-xl bg-emerald-400/15 flex items-center justify-center border border-emerald-400/20">
                <Check className="w-4.5 h-4.5 text-emerald-400" />
              </div>
              <h3 className="font-bold text-white text-lg">{t("after")}</h3>
            </div>
            <ul className="space-y-3.5 relative z-10">
              {afterItems.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 15 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.07 }}
                  className="flex items-start gap-3 text-sm text-cream"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-400/15 border border-emerald-400/25 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </span>
                  <span className="font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 text-purple font-semibold hover:underline text-sm"
          >
            {t("cta")} <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
