"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Mail, Clock } from "lucide-react";
import { useTranslations } from "next-intl";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: Props) {
  const t = useTranslations("contact");

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 24, stiffness: 300 }}
              className="w-full max-w-sm bg-ink-light border border-white/10 rounded-2xl p-6 shadow-2xl pointer-events-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-bold text-lg">{t("title")}</h2>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-ink-muted hover:text-white hover:bg-white/8 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <a
                  href="https://t.me/democlinic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/8 hover:border-purple/30 hover:bg-purple/10 transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-sky/15 flex items-center justify-center shrink-0">
                    <Send className="w-4 h-4 text-sky" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold group-hover:text-purple-light transition-colors">
                      {t("telegram")}
                    </p>
                    <p className="text-ink-muted text-xs">@democlinic</p>
                  </div>
                </a>

                <a
                  href="mailto:support@democlinic.uz"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/8 hover:border-purple/30 hover:bg-purple/10 transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-purple/15 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-purple-light" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold group-hover:text-purple-light transition-colors">
                      {t("email")}
                    </p>
                    <p className="text-ink-muted text-xs">support@democlinic.uz</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/8">
                  <div className="w-9 h-9 rounded-xl bg-emerald-400/15 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t("hours")}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full mt-5 py-2.5 rounded-xl bg-white/5 border border-white/8 text-ink-muted hover:text-white hover:bg-white/10 text-sm font-medium transition-all"
              >
                {t("close")}
              </button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
