"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Bell, Calendar, AlertTriangle, FlaskConical, UserPlus, CreditCard } from "lucide-react";
import { useTranslations } from "next-intl";

type Notif = {
  id: number;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  titleKey: string;
  bodyKey: string;
  time: string;
  read: boolean;
};

const INITIAL_NOTIFS: Notif[] = [
  { id: 0, icon: Calendar,      iconBg: "bg-purple/15",       iconColor: "text-purple-light", titleKey: "n0title", bodyKey: "n0body", time: "5 min", read: false },
  { id: 1, icon: AlertTriangle, iconBg: "bg-amber-400/15",    iconColor: "text-amber-400",    titleKey: "n1title", bodyKey: "n1body", time: "12 min", read: false },
  { id: 2, icon: FlaskConical,  iconBg: "bg-emerald-400/15",  iconColor: "text-emerald-400",  titleKey: "n2title", bodyKey: "n2body", time: "28 min", read: false },
  { id: 3, icon: UserPlus,      iconBg: "bg-sky/15",          iconColor: "text-sky",          titleKey: "n3title", bodyKey: "n3body", time: "1 soat", read: true  },
  { id: 4, icon: CreditCard,    iconBg: "bg-red-400/15",      iconColor: "text-red-400",      titleKey: "n4title", bodyKey: "n4body", time: "2 soat", read: true  },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationDrawer({ isOpen, onClose }: Props) {
  const t = useTranslations("notifications");
  const [notifs, setNotifs] = useState<Notif[]>(INITIAL_NOTIFS);

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: number) => setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  const unreadCount = notifs.filter((n) => !n.read).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 300, mass: 0.8 }}
            className="fixed top-0 right-0 h-full w-80 z-50 bg-ink-light border-l border-white/8 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/8 shrink-0">
              <div className="flex items-center gap-2.5">
                <Bell className="w-4.5 h-4.5 text-purple-light" style={{ width: 18, height: 18 }} />
                <span className="text-white font-semibold text-sm">{t("title")}</span>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 bg-purple/20 text-purple-light text-[10px] font-bold rounded-full border border-purple/30">
                    {unreadCount}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-ink-muted hover:text-purple-light text-xs font-medium transition-colors"
                  >
                    {t("markAllRead")}
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-ink-muted hover:text-white hover:bg-white/8 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto">
              {notifs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-ink-muted">
                  <Bell className="w-10 h-10 opacity-30" />
                  <p className="text-sm">{t("empty")}</p>
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {notifs.map((n) => {
                    const Icon = n.icon;
                    return (
                      <motion.button
                        key={n.id}
                        onClick={() => markRead(n.id)}
                        className={`w-full text-left px-5 py-4 flex gap-3 hover:bg-white/4 transition-colors ${n.read ? "opacity-50" : ""}`}
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.12 }}
                      >
                        <div className={`w-9 h-9 rounded-xl ${n.iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
                          <Icon className={`w-4 h-4 ${n.iconColor}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-sm font-semibold leading-snug ${n.read ? "text-ink-muted" : "text-white"}`}>
                              {t(n.titleKey as Parameters<typeof t>[0])}
                            </p>
                            {!n.read && (
                              <span className="w-2 h-2 rounded-full bg-purple shrink-0 mt-1.5" />
                            )}
                          </div>
                          <p className="text-cream-muted text-xs mt-0.5 leading-relaxed">
                            {t(n.bodyKey as Parameters<typeof t>[0])}
                          </p>
                          <p className="text-cream-muted/50 text-[10px] mt-1.5">{n.time}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
