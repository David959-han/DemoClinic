"use client";
import { motion } from "framer-motion";
import { Lock, Building2, Users, Stethoscope, TrendingUp, CheckCircle, XCircle } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { useRole } from "@/components/dashboard/RoleContext";
import rawClinicsData from "@/data/clinics.json";

type Clinic = {
  id: string; name: string; city: string; plan: string;
  patientsCount: number; doctorsCount: number; monthlyRevenue: number;
  status: string; joinedDate: string; adminEmail: string;
};

const clinics: Clinic[] = rawClinicsData as Clinic[];

const PLAN_CONFIG: Record<string, { label: string; color: string }> = {
  starter:    { label: "Starter",    color: "bg-gray-400/20 text-gray-400 border-gray-400/30" },
  pro:        { label: "Pro",        color: "bg-sky/20 text-sky border-sky/30" },
  enterprise: { label: "Enterprise", color: "bg-purple/20 text-purple-light border-purple/30" },
};

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const itemVariants = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } };

const MONTHS: Record<string, string[]> = {
  uz: ["Yan","Feb","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],
  en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  ar: ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
};

export default function AdminPage() {
  const t = useTranslations("admin");
  const locale = useLocale();
  const { role } = useRole();

  const formatAmount = (n: number) => `${n.toLocaleString("ru-RU")} ${t("currencyUnit")}`;
  const formatDate = (d: string) => {
    const date = new Date(d + "T00:00:00");
    const day = date.getDate().toString().padStart(2, "0");
    const month = (MONTHS[locale] ?? MONTHS.en)[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  if (role !== "super-admin") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 bg-red-400/10 border border-red-400/20 rounded-2xl flex flex-col items-center gap-3 max-w-sm text-center"
        >
          <div className="p-4 bg-red-400/20 rounded-full">
            <Lock className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-white font-bold text-lg">{t("accessDenied")}</h2>
          <p className="text-ink-muted text-sm">{t("accessDeniedMsg")}</p>
          <p className="text-ink-muted text-xs">{t("accessDeniedHint")}</p>
        </motion.div>
      </div>
    );
  }

  const totalPatients = clinics.reduce((s, c) => s + c.patientsCount, 0);
  const totalDoctors = clinics.reduce((s, c) => s + c.doctorsCount, 0);
  const totalRevenue = clinics.reduce((s, c) => s + c.monthlyRevenue, 0);
  const activeClinics = clinics.filter((c) => c.status === "active").length;

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-3 mb-1">
          <div className="p-2 bg-purple/20 rounded-xl">
            <Building2 className="w-5 h-5 text-purple-light" />
          </div>
          <h1 className="text-2xl font-bold text-white">{t("pageTitle")}</h1>
          <span className="px-2.5 py-0.5 bg-purple/20 text-purple-light text-xs font-semibold rounded-full border border-purple/30">
            {t("pageTitle")}
          </span>
        </div>
        <p className="text-ink-muted text-sm ml-11">{t("subtitle")}</p>
      </motion.div>

      {/* Global stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: t("totalClinics"),   value: clinics.length,                extra: `${activeClinics} ${t("activeSuffix")}`, icon: Building2,   iconBg: "bg-purple/20",      iconColor: "text-purple-light" },
          { label: t("totalPatients"),  value: totalPatients.toLocaleString(), extra: undefined,                               icon: Users,        iconBg: "bg-sky/20",         iconColor: "text-sky" },
          { label: t("totalDoctors"),   value: totalDoctors,                   extra: undefined,                               icon: Stethoscope,  iconBg: "bg-emerald-400/20", iconColor: "text-emerald-400" },
          { label: t("monthlyRevenue"), value: formatAmount(totalRevenue),     extra: undefined,                               icon: TrendingUp,   iconBg: "bg-amber-400/20",   iconColor: "text-amber-400" },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-ink-light border border-white/8 rounded-xl p-4">
              <div className={`p-2.5 rounded-xl ${card.iconBg} w-fit mb-3`}>
                <Icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
              <p className="text-white font-bold text-xl">{card.value}</p>
              <p className="text-ink-muted text-xs mt-0.5">{card.label}</p>
              {card.extra && <p className="text-emerald-400 text-[10px] mt-1">{card.extra}</p>}
            </div>
          );
        })}
      </motion.div>

      {/* Clinics table */}
      <motion.div variants={itemVariants} className="bg-ink-light/50 border border-white/8 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <h2 className="text-white font-semibold">{t("allClinics")}</h2>
          <span className="text-ink-muted text-sm">{clinics.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {[
                  t("columnClinic"), t("columnPlan"), t("columnPatients"),
                  t("columnDoctors"), t("columnRevenue"), t("columnStatus"), t("columnJoined"),
                ].map((h, i) => (
                  <th key={i} className={`text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider ${
                    i === 1 ? "hidden sm:table-cell" :
                    i === 2 || i === 3 ? "hidden md:table-cell" :
                    i === 4 ? "hidden lg:table-cell" :
                    i === 6 ? "hidden xl:table-cell" : ""
                  }`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {clinics.map((clinic, idx) => {
                const plan = PLAN_CONFIG[clinic.plan] ?? PLAN_CONFIG.starter;
                return (
                  <motion.tr
                    key={clinic.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05 }}
                    className="border-b border-white/4 hover:bg-white/4 transition-colors"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-purple/20 flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4 text-purple-light" />
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{clinic.name}</p>
                          <p className="text-ink-muted text-xs">{clinic.city}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${plan.color}`}>{plan.label}</span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-ink-muted" />
                        <span className="text-white text-sm">{clinic.patientsCount}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5 text-ink-muted" />
                        <span className="text-white text-sm">{clinic.doctorsCount}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <span className="text-white text-sm font-semibold">{formatAmount(clinic.monthlyRevenue)}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                        clinic.status === "active" ? "bg-emerald-400/20 text-emerald-400" : "bg-red-400/20 text-red-400"
                      }`}>
                        {clinic.status === "active" ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {clinic.status === "active" ? t("statusActive") : t("statusInactive")}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-ink-muted text-sm hidden xl:table-cell">{formatDate(clinic.joinedDate)}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
