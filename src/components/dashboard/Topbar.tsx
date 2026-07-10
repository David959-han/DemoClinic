"use client";
import { useState, useEffect } from "react";
import { Bell, Search, Menu, ChevronRight } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRole } from "./RoleContext";
import { NotificationDrawer } from "./NotificationDrawer";
import { useCalendar } from "@/context/CalendarContext";

const LOCALE_FLAGS: { code: string; flag: string; label: string }[] = [
  { code: "uz", flag: "🇺🇿", label: "UZ" },
  { code: "en", flag: "🇬🇧", label: "EN" },
  { code: "ar", flag: "🇸🇦", label: "AR" },
];

const ROLE_COLORS: Record<string, string> = {
  "super-admin": "bg-purple/20 text-purple-light border-purple/30",
  "clinic-admin": "bg-sky/20 text-sky border-sky/30",
  doctor: "bg-emerald-400/20 text-emerald-400 border-emerald-400/30",
  nurse: "bg-pink-400/20 text-pink-400 border-pink-400/30",
  pharmacist: "bg-amber-400/20 text-amber-400 border-amber-400/30",
  "lab-tech": "bg-cyan-400/20 text-cyan-400 border-cyan-400/30",
  receptionist: "bg-orange-400/20 text-orange-400 border-orange-400/30",
};

interface TopbarProps {
  onMobileMenuToggle?: () => void;
}

export function Topbar({ onMobileMenuToggle }: TopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { role } = useRole();
  const td = useTranslations("dashboard");
  const tt = useTranslations("topbar");
  const currentLocale = useLocale();
  const { calendarType, toggleCalendar } = useCalendar();
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarInitials, setAvatarInitials] = useState("JM");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("profile_settings");
      if (saved) {
        const { fullName } = JSON.parse(saved);
        if (fullName) {
          const initials = fullName.split(" ").map((w: string) => w[0]).join("").slice(0, 2).toUpperCase();
          setAvatarInitials(initials);
        }
      }
    } catch {}
  }, []);

  const BREADCRUMB_MAP: Record<string, string> = {
    "/dashboard": td("nav.dashboard"),
    "/dashboard/patients": td("nav.patients"),
    "/dashboard/appointments": td("nav.appointments"),
    "/dashboard/doctors": td("nav.doctors"),
    "/dashboard/billing": td("nav.billing"),
    "/dashboard/pharmacy": td("nav.pharmacy"),
    "/dashboard/lab": td("nav.lab"),
    "/dashboard/admin": td("nav.admin"),
    "/dashboard/settings": td("nav.settings"),
  };

  const breadcrumb = BREADCRUMB_MAP[pathname] ?? td("nav.dashboard");
  const roleColor = ROLE_COLORS[role] ?? ROLE_COLORS["clinic-admin"];
  const roleLabel = td(`roles.${role}`);

  const handleLocaleChange = (locale: string) => {
    router.replace(pathname, { locale });
  };

  return (
    <>
    <header className="h-14 flex items-center px-4 gap-4 bg-ink/80 backdrop-blur-md border-b border-white/5 shrink-0">
      {/* Mobile menu button */}
      <button
        onClick={onMobileMenuToggle}
        className="md:hidden p-2 rounded-lg text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm flex-1 min-w-0">
        <span className="text-ink-muted hidden sm:block">DemoClinic</span>
        <ChevronRight className="w-3.5 h-3.5 text-ink-muted hidden sm:block" />
        <span className="text-white font-medium truncate">{breadcrumb}</span>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Search */}
        <button className="p-2 rounded-lg text-ink-muted hover:text-white hover:bg-white/5 transition-colors">
          <Search className="w-4.5 h-4.5" style={{ width: "18px", height: "18px" }} />
        </button>

        {/* Notifications */}
        <button
          onClick={() => setNotifOpen(true)}
          className="relative p-2 rounded-lg text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
        >
          <Bell style={{ width: "18px", height: "18px" }} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-purple rounded-full flex items-center justify-center text-[9px] font-bold text-white">
            3
          </span>
        </button>

        {/* Hijri/Gregorian toggle — only in Arabic */}
        {currentLocale === "ar" && (
          <div className="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
            <button
              onClick={() => calendarType !== "gregorian" && toggleCalendar()}
              className={`px-2.5 py-1 text-xs font-medium transition-all ${
                calendarType === "gregorian"
                  ? "bg-white/15 text-white"
                  : "text-ink-muted hover:text-white"
              }`}
            >
              {tt("gregorian")}
            </button>
            <span className="text-white/20 text-xs select-none">|</span>
            <button
              onClick={() => calendarType !== "hijri" && toggleCalendar()}
              className={`px-2.5 py-1 text-xs font-medium transition-all ${
                calendarType === "hijri"
                  ? "bg-white/15 text-white"
                  : "text-ink-muted hover:text-white"
              }`}
            >
              {tt("hijri")}
            </button>
          </div>
        )}

        {/* Locale switcher */}
        <div className="flex items-center gap-0.5 bg-white/5 rounded-lg p-0.5">
          {LOCALE_FLAGS.map((loc) => (
            <button
              key={loc.code}
              onClick={() => handleLocaleChange(loc.code)}
              className={`px-2 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
                currentLocale === loc.code
                  ? "bg-purple text-white"
                  : "text-ink-muted hover:text-white"
              }`}
            >
              {loc.label}
            </button>
          ))}
        </div>

        {/* Role badge + avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
          <span
            className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${roleColor}`}
          >
            {roleLabel}
          </span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple to-sky flex items-center justify-center text-white text-xs font-bold">
            {avatarInitials}
          </div>
        </div>
      </div>
    </header>

    <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  );
}
