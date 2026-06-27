"use client";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export function MarqueeSection() {
  const t = useTranslations("marquee");
  const items = Array.from({ length: 10 }, (_, i) => t(`item${i + 1}`));
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden bg-ink border-y border-white/8 py-4">
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-ink to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-ink to-transparent" />
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-3 shrink-0">
            <Activity className="w-3.5 h-3.5 text-purple shrink-0" />
            <span className="text-cream-muted text-sm font-medium">{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
