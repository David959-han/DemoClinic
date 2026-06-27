"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  CreditCard,
  Building2,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  User,
  X,
  Pill,
  FlaskConical,
  LogOut,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useRole, type Role } from "./RoleContext";

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

const ROLE_LABELS: Record<Role, string> = {
  "super-admin": "Super Admin",
  "clinic-admin": "Klinika Admin",
  "doctor": "Shifokor",
  "nurse": "Hamshira",
  "pharmacist": "Farmatsevt",
  "lab-tech": "Lab Texnik",
  "receptionist": "Resepshnist",
};

const NAV_ITEMS: {
  href: string;
  icon: React.ElementType;
  navKey: string;
  roles: Role[] | null;
}[] = [
  { href: "/dashboard", icon: LayoutDashboard, navKey: "nav.dashboard", roles: null },
  { href: "/dashboard/patients", icon: Users, navKey: "nav.patients", roles: ["super-admin", "clinic-admin", "doctor", "nurse", "receptionist"] },
  { href: "/dashboard/appointments", icon: Calendar, navKey: "nav.appointments", roles: ["super-admin", "clinic-admin", "doctor", "nurse", "receptionist"] },
  { href: "/dashboard/doctors", icon: Stethoscope, navKey: "nav.doctors", roles: ["super-admin", "clinic-admin", "doctor"] },
  { href: "/dashboard/billing", icon: CreditCard, navKey: "nav.billing", roles: ["super-admin", "clinic-admin", "receptionist", "pharmacist"] },
  { href: "/dashboard/pharmacy", icon: Pill, navKey: "nav.pharmacy", roles: ["super-admin", "clinic-admin", "pharmacist"] },
  { href: "/dashboard/lab", icon: FlaskConical, navKey: "nav.lab", roles: ["super-admin", "clinic-admin", "lab-tech", "doctor"] },
];

const ROLE_BUTTONS: { value: Role; short: string }[] = [
  { value: "super-admin", short: "SA" },
  { value: "clinic-admin", short: "KA" },
  { value: "doctor", short: "DR" },
  { value: "nurse", short: "NS" },
  { value: "pharmacist", short: "PH" },
  { value: "lab-tech", short: "LB" },
  { value: "receptionist", short: "RE" },
];

export function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole } = useRole();
  const t = useTranslations("dashboard");
  const tn = useTranslations("nav");

  const handleLogout = () => {
    localStorage.removeItem("demo_role");
    router.push("/login");
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative hidden md:flex flex-col h-screen bg-ink border-r border-white/5 shrink-0 overflow-hidden z-20"
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center shrink-0 shadow-purple">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <span className="text-white font-bold text-sm whitespace-nowrap">DemoClinic</span>
                  <p className="text-ink-muted text-xs whitespace-nowrap">CRM Tizimi</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-5 -right-3 w-6 h-6 bg-ink-light border border-white/10 rounded-full flex items-center justify-center text-ink-muted hover:text-white hover:border-purple/50 transition-colors z-30"
        >
          {collapsed ? (
            <ChevronRight className="w-3 h-3" />
          ) : (
            <ChevronLeft className="w-3 h-3" />
          )}
        </button>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
          {NAV_ITEMS.filter(item => item.roles === null || item.roles.includes(role)).map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                  active
                    ? "bg-purple/20 border-l-2 border-purple text-white"
                    : "text-ink-muted hover:text-white hover:bg-white/5 border-l-2 border-transparent"
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 transition-colors ${
                    active ? "text-purple-light" : "text-ink-muted group-hover:text-white"
                  }`}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-sm font-medium whitespace-nowrap overflow-hidden"
                    >
                      {t(item.navKey)}
                    </motion.span>
                  )}
                </AnimatePresence>
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-ink-light border border-white/10 rounded-lg text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {t(item.navKey)}
                  </div>
                )}
              </Link>
            );
          })}

          {/* Super admin only */}
          {role === "super-admin" && (
            <>
              <div className="pt-3 pb-1">
                <AnimatePresence>
                  {!collapsed && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.4 }}
                      exit={{ opacity: 0 }}
                      className="text-ink-muted text-[10px] font-semibold uppercase tracking-wider px-3"
                    >
                      Admin
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <Link
                href="/dashboard/admin"
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                  isActive("/dashboard/admin")
                    ? "bg-purple/20 border-l-2 border-purple text-white"
                    : "text-ink-muted hover:text-white hover:bg-white/5 border-l-2 border-transparent"
                }`}
              >
                <Building2
                  className={`w-5 h-5 shrink-0 ${
                    isActive("/dashboard/admin") ? "text-purple-light" : "text-ink-muted group-hover:text-white"
                  }`}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {t("nav.admin")}
                    </motion.span>
                  )}
                </AnimatePresence>
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-ink-light border border-white/10 rounded-lg text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {t("nav.admin")}
                  </div>
                )}
              </Link>
            </>
          )}
        </nav>

        {/* Settings */}
        <div className="px-2 py-2 border-t border-white/5">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-ink-muted hover:text-white hover:bg-white/5 transition-all duration-200 group border-l-2 border-transparent"
          >
            <Settings className="w-5 h-5 shrink-0 group-hover:rotate-45 transition-transform duration-300" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  {t("nav.settings")}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>

        {/* Role switcher + user info */}
        <div className="border-t border-white/5 p-3 space-y-3 shrink-0">
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <p className="text-[10px] text-ink-muted font-semibold uppercase tracking-wider mb-2 px-1">
                  Rol almashtirish (Demo)
                </p>
                <div className="grid grid-cols-4 gap-1">
                  {ROLE_BUTTONS.map((rb) => (
                    <button
                      key={rb.value}
                      onClick={() => setRole(rb.value)}
                      className={`flex-1 text-[10px] py-1.5 rounded-lg font-medium transition-all duration-200 ${
                        role === rb.value
                          ? "bg-purple text-white"
                          : "bg-white/5 text-ink-muted hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {rb.short}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* User card */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-white" />
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 min-w-0"
                >
                  <p className="text-white text-xs font-medium truncate">Dr. Mahmudov</p>
                  <p className="text-ink-muted text-[10px] truncate capitalize">
                    {ROLE_LABELS[role]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              onClick={handleLogout}
              title={tn("logout")}
              className="p-1.5 rounded-lg text-ink-muted hover:text-red-400 hover:bg-red-400/10 transition-all shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile sidebar drawer */}
      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : -280 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 h-full w-[240px] flex md:hidden flex-col bg-ink border-r border-white/5 z-40 overflow-hidden"
      >
        {/* Logo + close button */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center shrink-0 shadow-purple">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-white font-bold text-sm whitespace-nowrap">DemoClinic</span>
              <p className="text-ink-muted text-xs whitespace-nowrap">CRM Tizimi</p>
            </div>
          </div>
          <button
            onClick={() => onMobileClose?.()}
            className="p-1.5 text-ink-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
          {NAV_ITEMS.filter(item => item.roles === null || item.roles.includes(role)).map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onMobileClose?.()}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  active
                    ? "bg-purple/20 border-l-2 border-purple text-white"
                    : "text-ink-muted hover:text-white hover:bg-white/5 border-l-2 border-transparent"
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 transition-colors ${
                    active ? "text-purple-light" : "text-ink-muted group-hover:text-white"
                  }`}
                />
                <span className="text-sm font-medium whitespace-nowrap overflow-hidden">
                  {t(item.navKey)}
                </span>
              </Link>
            );
          })}

          {/* Super admin only */}
          {role === "super-admin" && (
            <>
              <div className="pt-3 pb-1">
                <p className="text-ink-muted text-[10px] font-semibold uppercase tracking-wider px-3 opacity-40">
                  Admin
                </p>
              </div>
              <Link
                href="/dashboard/admin"
                onClick={() => onMobileClose?.()}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  isActive("/dashboard/admin")
                    ? "bg-purple/20 border-l-2 border-purple text-white"
                    : "text-ink-muted hover:text-white hover:bg-white/5 border-l-2 border-transparent"
                }`}
              >
                <Building2
                  className={`w-5 h-5 shrink-0 ${
                    isActive("/dashboard/admin") ? "text-purple-light" : "text-ink-muted group-hover:text-white"
                  }`}
                />
                <span className="text-sm font-medium whitespace-nowrap">
                  {t("nav.admin")}
                </span>
              </Link>
            </>
          )}
        </nav>

        {/* Settings */}
        <div className="px-2 py-2 border-t border-white/5">
          <Link
            href="/dashboard/settings"
            onClick={() => onMobileClose?.()}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-ink-muted hover:text-white hover:bg-white/5 transition-all duration-200 group border-l-2 border-transparent"
          >
            <Settings className="w-5 h-5 shrink-0 group-hover:rotate-45 transition-transform duration-300" />
            <span className="text-sm font-medium whitespace-nowrap">{t("nav.settings")}</span>
          </Link>
        </div>

        {/* Role switcher + user info */}
        <div className="border-t border-white/5 p-3 space-y-3 shrink-0">
          <div>
            <p className="text-[10px] text-ink-muted font-semibold uppercase tracking-wider mb-2 px-1">
              Rol almashtirish (Demo)
            </p>
            <div className="grid grid-cols-4 gap-1">
              {ROLE_BUTTONS.map((rb) => (
                <button
                  key={rb.value}
                  onClick={() => setRole(rb.value)}
                  className={`flex-1 text-[10px] py-1.5 rounded-lg font-medium transition-all duration-200 ${
                    role === rb.value
                      ? "bg-purple text-white"
                      : "bg-white/5 text-ink-muted hover:text-white hover:bg-white/10"
                  }`}
                >
                  {rb.short}
                </button>
              ))}
            </div>
          </div>

          {/* User card */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">Dr. Mahmudov</p>
              <p className="text-ink-muted text-[10px] truncate capitalize">
                {ROLE_LABELS[role]}
              </p>
            </div>
            <button
              onClick={handleLogout}
              title={tn("logout")}
              className="p-1.5 rounded-lg text-ink-muted hover:text-red-400 hover:bg-red-400/10 transition-all shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
