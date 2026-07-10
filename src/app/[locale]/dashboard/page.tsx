"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Calendar,
  TrendingUp,
  Stethoscope,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useCalendar } from "@/context/CalendarContext";
import { formatDateShort } from "@/utils/dateFormat";
import {
  BarChart, Bar, AreaChart, Area,
  XAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import appointmentsData from "@/data/appointments.json";
import patientsData from "@/data/patients.json";
import clinicStats from "@/data/clinicStats.json";

const LOCALE_MAP: Record<string, string> = {
  uz: "uz-UZ",
  en: "en-US",
  ar: "ar-SA",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

interface TooltipProps { active?: boolean; payload?: { value: number }[]; label?: string; }

function VisitsTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-light border border-white/10 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-ink-muted text-[10px] mb-0.5">{label}</p>
      <p className="text-white text-sm font-bold">{payload[0].value}</p>
    </div>
  );
}

function RevenueTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-light border border-white/10 rounded-xl px-3 py-2 shadow-xl">
      <p className="text-ink-muted text-[10px] mb-0.5">{label}</p>
      <p className="text-white text-sm font-bold">${(payload[0].value / 1_000).toFixed(0)}K USD</p>
    </div>
  );
}

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const ts = useTranslations("settings");
  const locale = useLocale();
  const jsLocale = LOCALE_MAP[locale] ?? "en-US";
  const { calendarType } = useCalendar();

  const STATUS_CONFIG = {
    pending:   { label: t("status.pending"),   color: "bg-amber-400/20 text-amber-400",   dot: "bg-amber-400" },
    confirmed: { label: t("status.confirmed"), color: "bg-sky/20 text-sky",               dot: "bg-sky" },
    completed: { label: t("status.completed"), color: "bg-emerald-400/20 text-emerald-400", dot: "bg-emerald-400" },
    cancelled: { label: t("status.cancelled"), color: "bg-red-400/20 text-red-400",       dot: "bg-red-400" },
    no_show:   { label: t("status.no_show"),   color: "bg-gray-400/20 text-gray-400",     dot: "bg-gray-400" },
  };

  const TYPE_CONFIG = {
    consultation: { label: t("apptType.consultation"), color: "bg-purple/20 text-purple-light" },
    followup:     { label: t("apptType.followup"),     color: "bg-sky/20 text-sky" },
    checkup:      { label: t("apptType.checkup"),      color: "bg-emerald-400/20 text-emerald-400" },
    emergency:    { label: t("apptType.emergency"),    color: "bg-red-400/20 text-red-400" },
  };

  const STAT_CARDS = [
    {
      title: t("todayPatients"),
      value: clinicStats.todayPatients.toLocaleString(),
      trend: clinicStats.todayPatientsTrend,
      trendLabel: t("vsLastWeek"),
      icon: Users,
      iconBg: "bg-purple/20",
      iconColor: "text-purple-light",
      positive: true,
    },
    {
      title: t("pendingAppointments"),
      value: String(clinicStats.pendingAppointments),
      badge: `${clinicStats.pendingUrgent} ${t("urgentBadge")}`,
      badgeColor: "bg-red-400/20 text-red-400",
      icon: Calendar,
      iconBg: "bg-sky/20",
      iconColor: "text-sky",
    },
    {
      title: t("monthlyRevenue"),
      value: clinicStats.monthlyRevenue.toLocaleString("ru-RU"),
      suffix: ` ${t("som")}`,
      trend: clinicStats.monthlyRevenueTrend,
      trendLabel: t("vsLastMonth"),
      icon: TrendingUp,
      iconBg: "bg-emerald-400/20",
      iconColor: "text-emerald-400",
      positive: true,
    },
    {
      title: t("activeDoctors"),
      value: String(clinicStats.activeDoctors),
      suffix: `/${clinicStats.totalDoctors}`,
      trend: `${Math.round((clinicStats.activeDoctors / clinicStats.totalDoctors) * 100)}%`,
      trendLabel: t("availability"),
      icon: Stethoscope,
      iconBg: "bg-amber-400/20",
      iconColor: "text-amber-400",
      positive: true,
    },
  ];

  const recentAppointments = [...appointmentsData]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const upcomingToday = appointmentsData
    .filter((a) => a.status === "confirmed" || a.status === "pending")
    .slice(0, 4);

  const recentPatients = [...patientsData]
    .sort((a, b) => new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime())
    .slice(0, 4);

  const formatDate = (dateStr: string) => formatDateShort(dateStr, locale, calendarType);

  // Client-only: avoids SSR/client hydration mismatch with date formatting
  const [currentDate, setCurrentDate] = useState("");
  useEffect(() => {
    const today = new Date();
    const opts: Intl.DateTimeFormatOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    if (calendarType === "hijri") {
      const hijriLocale = locale === "ar" ? "ar-SA-u-ca-islamic-civil" : "en-US-u-ca-islamic-civil";
      setCurrentDate(new Intl.DateTimeFormat(hijriLocale, opts).format(today));
    } else {
      // Force Gregorian explicitly to avoid ar-SA browser default to Islamic
      const gregLocale = locale === "ar" ? "ar-SA-u-ca-gregory" : jsLocale;
      setCurrentDate(new Intl.DateTimeFormat(gregLocale, opts).format(today));
    }
  }, [jsLocale, calendarType, locale]);

  const confirmedCount = appointmentsData.filter((a) => a.status === "confirmed").length;
  const pendingCount   = appointmentsData.filter((a) => a.status === "pending").length;
  const completedCount = appointmentsData.filter((a) => a.status === "completed").length;
  const progressTotal  = confirmedCount + pendingCount + completedCount || 1;

  const progressStats = [
    { label: t("progressConfirmed"), count: confirmedCount, total: progressTotal, color: "bg-sky" },
    { label: t("progressPending"),   count: pendingCount,   total: progressTotal, color: "bg-amber-400" },
    { label: t("progressCompleted"), count: completedCount, total: progressTotal, color: "bg-emerald-400" },
  ];

  const weeklyChartData = clinicStats.weeklyVisits.map((d) => ({
    day: ts(`days.${d.day}`),
    visits: d.visits,
  }));

  const revenueChartData = clinicStats.revenueByMonth;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {t("welcome")}, {t("doctorName")} 👋
          </h1>
          <p className="text-ink-muted text-sm mt-1 capitalize">{currentDate}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-400/10 border border-emerald-400/20 rounded-full">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-xs font-medium">{t("live")}</span>
          </div>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAT_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -2, scale: 1.01 }}
              className="bg-ink-light border border-white/8 rounded-2xl p-5 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2.5 rounded-xl ${card.iconBg}`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                {card.trend && (
                  <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${card.positive ? "bg-emerald-400/10 text-emerald-400" : "bg-red-400/10 text-red-400"}`}>
                    <ArrowUpRight className="w-3 h-3" />
                    {card.trend}
                  </div>
                )}
                {card.badge && (
                  <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${card.badgeColor}`}>
                    {card.badge}
                  </span>
                )}
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-white">{card.value}</span>
                  {card.suffix && <span className="text-ink-muted text-sm">{card.suffix}</span>}
                </div>
                <p className="text-ink-muted text-sm mt-1">{card.title}</p>
                {card.trendLabel && (
                  <p className="text-ink-muted text-[11px] mt-0.5 opacity-70">{card.trendLabel}</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Charts */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Weekly Visits */}
        <div className="bg-ink-light border border-white/8 rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4">{t("weeklyVisits")}</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyChartData} barSize={24}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#4A4A6A", fontSize: 11 }}
              />
              <Tooltip content={<VisitsTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
              <Bar dataKey="visits" fill="#7C3AED" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Trend */}
        <div className="bg-ink-light border border-white/8 rounded-2xl p-5">
          <h2 className="text-white font-semibold mb-4">{t("revenueTrend")}</h2>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#4A4A6A", fontSize: 11 }}
              />
              <Tooltip content={<RevenueTooltip />} cursor={{ stroke: "rgba(255,255,255,0.08)", strokeWidth: 1 }} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#38BDF8"
                strokeWidth={2}
                fill="url(#skyGrad)"
                dot={false}
                activeDot={{ r: 4, fill: "#38BDF8", stroke: "#1C1C2E", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Recent appointments */}
        <motion.div variants={itemVariants} className="lg:col-span-3 bg-ink-light border border-white/8 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">{t("recentAppointments")}</h2>
            <Link href="/dashboard/appointments" className="flex items-center gap-1 text-purple-light text-xs hover:text-purple transition-colors">
              {t("viewAll")} <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentAppointments.map((appt) => {
              const status = STATUS_CONFIG[appt.status as keyof typeof STATUS_CONFIG];
              const type = TYPE_CONFIG[appt.type as keyof typeof TYPE_CONFIG];
              return (
                <div key={appt.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors border border-white/5">
                  <div className="w-9 h-9 rounded-full bg-purple/20 flex items-center justify-center shrink-0">
                    <span className="text-purple-light text-xs font-bold">
                      {appt.patientName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{appt.patientName}</p>
                    <p className="text-ink-muted text-xs truncate">{appt.doctorName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-white text-xs font-medium">{formatDate(appt.date)}</p>
                    <p className="text-ink-muted text-xs">{appt.time}</p>
                  </div>
                  <div className="flex flex-col gap-1 shrink-0">
                    {type && (
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${type.color}`}>
                        {type.label}
                      </span>
                    )}
                    {status && (
                      <span className={`flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full ${status.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                        {status.label}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Today's schedule */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-ink-light border border-white/8 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">{t("upcomingToday")}</h2>
            <span className="text-ink-muted text-xs">
              {upcomingToday.length}{t("countSuffix") ? ` ${t("countSuffix")}` : ""}
            </span>
          </div>
          <div className="space-y-3">
            {upcomingToday.map((appt, idx) => {
              const status = STATUS_CONFIG[appt.status as keyof typeof STATUS_CONFIG];
              const StatusIcon =
                appt.status === "confirmed" ? CheckCircle2 :
                appt.status === "cancelled" ? XCircle : AlertCircle;
              return (
                <div key={appt.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${idx === 0 ? "bg-purple text-white" : "bg-white/5 text-ink-muted"}`}>
                      {appt.time}
                    </div>
                    {idx < upcomingToday.length - 1 && (
                      <div className="w-0.5 h-6 bg-white/5 my-1" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 pb-2">
                    <p className="text-white text-xs font-medium truncate">{appt.patientName}</p>
                    <p className="text-ink-muted text-[11px] truncate">{appt.doctorName}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-ink-muted" />
                      <span className="text-ink-muted text-[10px]">{appt.duration} {t("minLabel")}</span>
                      {status && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ml-1 ${status.color}`}>
                          {status.label}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress bars */}
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-ink-muted text-[11px] mb-3">{t("todayStatus")}</p>
            {progressStats.map((stat) => (
              <div key={stat.label} className="mb-2">
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-ink-muted">{stat.label}</span>
                  <span className="text-white">{stat.count}/{stat.total}</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(stat.count / stat.total) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className={`h-full rounded-full ${stat.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent patients */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">{t("recentPatients")}</h2>
          <Link href="/dashboard/patients" className="flex items-center gap-1 text-purple-light text-xs hover:text-purple transition-colors">
            {t("viewAll")} <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {recentPatients.map((patient, idx) => (
            <motion.div
              key={patient.id}
              whileHover={{ y: -2 }}
              className="bg-ink-light border border-white/8 rounded-xl p-4 hover:border-purple/20 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 ${["bg-purple", "bg-sky-dark", "bg-emerald-600", "bg-amber-600"][idx % 4]}`}>
                  {patient.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{patient.name}</p>
                  <p className="text-ink-muted text-xs">{patient.age} {t("yearsOld")} • {patient.bloodType}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-ink-muted text-[10px]">{formatDate(patient.lastVisit)}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${patient.status === "active" ? "bg-emerald-400/20 text-emerald-400" : "bg-red-400/20 text-red-400"}`}>
                      {patient.status === "active" ? t("patientActive") : t("patientInactive")}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
