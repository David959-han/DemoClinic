"use client";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Globe } from "lucide-react";

const locales = [
  { code: "uz", label: "O'zbek", short: "UZ", flag: "🇺🇿" },
  { code: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { code: "ar", label: "العربية", short: "AR", flag: "🇸🇦" },
];

export function LanguageSwitcher({ variant = "dark" }: { variant?: "light" | "dark" }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const current = locales.find((l) => l.code === locale) ?? locales[0];

  const handleChange = (code: string) => {
    router.replace(pathname, { locale: code });
    setOpen(false);
  };

  const isDark = variant === "dark";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
          isDark
            ? "bg-white/10 text-cream hover:bg-white/20 border border-white/10"
            : "bg-ink/5 text-ink hover:bg-ink/10 border border-ink/10"
        }`}
      >
        <Globe className="w-3.5 h-3.5" />
        <span>{current.short}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-xs"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full mt-2 right-0 z-50 min-w-[140px] rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-ink/90 backdrop-blur-xl"
            >
              {locales.map((loc) => (
                <button
                  key={loc.code}
                  onClick={() => handleChange(loc.code)}
                  className={`flex items-center gap-3 px-4 py-2.5 w-full text-sm text-left transition-colors ${
                    loc.code === locale
                      ? "bg-purple/20 text-purple-light font-semibold"
                      : "text-cream hover:bg-white/10"
                  }`}
                >
                  <span className="text-base">{loc.flag}</span>
                  <span>{loc.label}</span>
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
