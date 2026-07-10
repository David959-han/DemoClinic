"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, FlaskConical, Clock, CheckCircle2, Loader2, X, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useTranslations, useMessages, useLocale } from "next-intl";
import { useCalendar } from "@/context/CalendarContext";
import { formatDate } from "@/utils/dateFormat";
import { useRole } from "@/components/dashboard/RoleContext";
import { useToast } from "@/components/ui/Toast";
import labData from "@/data/labResults.json";

type LabResult = typeof labData[0];
type ResultItem = { name: string; value: string; unit: string; normalRange: string; flag: string };

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

export default function LabPage() {
  const t = useTranslations("lab");
  const messages = useMessages();
  const labMsgs = (messages["lab"] ?? {}) as Record<string, unknown>;
  const testNamesMap = (labMsgs["testNames"] ?? {}) as Record<string, string>;
  const categoriesMap = (labMsgs["categories"] ?? {}) as Record<string, string>;
  const resultNamesMap = (labMsgs["resultNames"] ?? {}) as Record<string, string>;
  const tName = (s: string) => testNamesMap[s] ?? s;
  const tCat  = (s: string) => categoriesMap[s] ?? s;
  const tRes  = (s: string) => resultNamesMap[s] ?? s;
  const locale = useLocale();
  const { calendarType } = useCalendar();
  const { role } = useRole();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<LabResult | null>(null);

  const canAdd = ["super-admin", "clinic-admin", "lab-tech"].includes(role);

  const stats = useMemo(() => {
    const pending = labData.filter((l) => l.status === "pending").length;
    const inProgress = labData.filter((l) => l.status === "in-progress").length;
    const completed = labData.filter((l) => l.status === "completed").length;
    return { total: labData.length, pending, inProgress, completed };
  }, []);

  const filtered = useMemo(() => {
    return labData.filter((l) => {
      const matchSearch =
        l.testName.toLowerCase().includes(search.toLowerCase()) ||
        l.patientName.toLowerCase().includes(search.toLowerCase()) ||
        l.doctorName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || l.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  const statusConfig = (status: string) => {
    if (status === "completed") return { color: "bg-emerald-400/15 text-emerald-400", icon: CheckCircle2, label: t("completed") };
    if (status === "in-progress") return { color: "bg-sky/15 text-sky animate-pulse", icon: Loader2, label: t("inProgress") };
    return { color: "bg-amber-400/15 text-amber-400", icon: Clock, label: t("pending") };
  };

  const flagConfig = (flag: string) => {
    if (flag === "high") return { color: "text-red-400", Icon: TrendingUp };
    if (flag === "low") return { color: "text-amber-400", Icon: TrendingDown };
    return { color: "text-emerald-400", Icon: Minus };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
          <p className="text-ink-muted text-sm mt-0.5">{t("subtitle", { count: labData.length })}</p>
        </div>
        {canAdd && (
          <button
            onClick={() => toast(t("comingSoon"))}
            className="flex items-center gap-2 bg-purple hover:bg-purple/80 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            {t("addTest")}
          </button>
        )}
      </motion.div>

      {/* Stats */}
      <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {[
          { icon: FlaskConical, label: t("totalTests"), value: stats.total, color: "text-purple-light", bg: "bg-purple/10" },
          { icon: Clock, label: t("pendingCount"), value: stats.pending, color: "text-amber-400", bg: "bg-amber-400/10" },
          { icon: Loader2, label: t("inProgressCount"), value: stats.inProgress, color: "text-sky", bg: "bg-sky/10" },
          { icon: CheckCircle2, label: t("completedToday"), value: stats.completed, color: "text-emerald-400", bg: "bg-emerald-400/10" },
        ].map((s, i) => (
          <motion.div key={i} variants={item} className="bg-ink-light border border-white/8 rounded-2xl p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <p className="text-ink-muted text-xs">{s.label}</p>
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Search + status tabs */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("search")}
            className="w-full pl-10 pr-4 py-2.5 bg-ink-light border border-white/8 rounded-xl text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-purple/50 transition-colors"
          />
        </div>
        <div className="flex gap-1.5">
          {["all", "pending", "in-progress", "completed"].map((s) => {
            const label = s === "all" ? t("all") : s === "pending" ? t("pending") : s === "in-progress" ? t("inProgress") : t("completed");
            return (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  statusFilter === s ? "bg-purple text-white" : "bg-ink-light border border-white/8 text-ink-muted hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Cards grid */}
      <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.length === 0 ? (
          <div className="col-span-2 flex flex-col items-center justify-center py-16 gap-3 bg-ink-light border border-white/8 rounded-2xl">
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
              <FlaskConical className="w-7 h-7 text-ink-muted" />
            </div>
            <p className="text-white font-medium text-sm">{t("noData")}</p>
            <p className="text-ink-muted text-xs">{t("noDataHint")}</p>
          </div>
        ) : (
          filtered.map((lab) => {
            const sc = statusConfig(lab.status);
            const StatusIcon = sc.icon;
            return (
              <motion.div
                key={lab.id}
                variants={item}
                className="bg-ink-light border border-white/8 rounded-2xl p-4 hover:border-purple/30 transition-all cursor-pointer group"
                onClick={() => lab.status === "completed" && setSelected(lab)}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-purple/10 flex items-center justify-center shrink-0">
                      <FlaskConical className="w-4 h-4 text-purple-light" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{tName(lab.testName)}</p>
                      <p className="text-ink-muted text-xs">{tCat(lab.category)}</p>
                    </div>
                  </div>
                  <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${sc.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    {sc.label}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="text-ink-muted">{t("patient")}</p>
                    <p className="text-white font-medium">{lab.patientName}</p>
                  </div>
                  <div>
                    <p className="text-ink-muted">{t("doctor")}</p>
                    <p className="text-white font-medium truncate">{lab.doctorName}</p>
                  </div>
                  <div>
                    <p className="text-ink-muted">{t("requestDate")}</p>
                    <p className="text-white">{formatDate(lab.requestDate, locale, calendarType)}</p>
                  </div>
                  <div>
                    <p className="text-ink-muted">{t("statusLabel")}</p>
                    <p className="text-white">{lab.completedDate ? formatDate(lab.completedDate, locale, calendarType) : "—"}</p>
                  </div>
                </div>
                {lab.status === "completed" && (
                  <div className="mt-3 pt-3 border-t border-white/5 text-xs text-purple-light font-medium group-hover:text-purple transition-colors">
                    {t("viewResult")} →
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </motion.div>

      {/* Result detail modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-lg mx-auto bg-ink-light border border-white/10 rounded-3xl p-6 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-white font-bold text-lg">{tName(selected.testName)}</h3>
                  <p className="text-ink-muted text-sm">{selected.patientName} · {selected.completedDate}</p>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 rounded-xl text-ink-muted hover:text-white hover:bg-white/5 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-2 text-xs text-ink-muted font-semibold uppercase tracking-wider px-3 pb-1 border-b border-white/8">
                  <span>{t("testName")}</span>
                  <span className="text-center">{t("result")}</span>
                  <span className="text-center">{t("normalRange")}</span>
                  <span className="text-center">{t("flag")}</span>
                </div>
                {(selected.results as ResultItem[]).map((r, i) => {
                  const fc = flagConfig(r.flag);
                  const FlagIcon = fc.Icon;
                  return (
                    <div key={i} className={`grid grid-cols-4 gap-2 items-center px-3 py-2.5 rounded-xl text-sm ${r.flag !== "normal" ? "bg-white/5" : ""}`}>
                      <span className="text-white font-medium">{tRes(r.name)}</span>
                      <span className={`text-center font-bold ${fc.color}`}>{r.value} {r.unit}</span>
                      <span className="text-center text-ink-muted text-xs">{r.normalRange}</span>
                      <div className="flex justify-center">
                        <FlagIcon className={`w-4 h-4 ${fc.color}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
