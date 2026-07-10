"use client";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useCalendar } from "@/context/CalendarContext";
import { formatDate } from "@/utils/dateFormat";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useToast } from "@/components/ui/Toast";
import {
  Search, Plus, X, Calendar, Clock,
  Stethoscope, FileText, CalendarPlus,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import rawAppointmentsData from "@/data/appointments.json";
import rawPatientsData from "@/data/patients.json";
import rawDoctorsData from "@/data/doctors.json";
import { validateRequired } from "@/utils/validate";

type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  duration: number;
  type: string;
  status: string;
  notes: string;
  clinicId: string;
};

const initialAppointments: Appointment[] = rawAppointmentsData as Appointment[];
const STATUS_TABS = ["all", "pending", "confirmed", "completed", "cancelled"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const cardVariants = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } };

export default function AppointmentsPage() {
  const t = useTranslations("appointments");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { toast } = useToast();
  const { calendarType } = useCalendar();

  const STATUS_CONFIG: Record<string, { label: string; color: string; dot: string }> = {
    pending:   { label: t("status.pending"),   color: "bg-amber-400/20 text-amber-400", dot: "bg-amber-400" },
    confirmed: { label: t("status.confirmed"), color: "bg-sky/20 text-sky",             dot: "bg-sky" },
    completed: { label: t("status.completed"), color: "bg-emerald-400/20 text-emerald-400", dot: "bg-emerald-400" },
    cancelled: { label: t("status.cancelled"), color: "bg-red-400/20 text-red-400",     dot: "bg-red-400" },
    no_show:   { label: t("status.no_show"),   color: "bg-gray-400/20 text-gray-400",   dot: "bg-gray-400" },
  };

  const TYPE_CONFIG: Record<string, { label: string; color: string }> = {
    consultation: { label: t("types.consultation"), color: "bg-purple/20 text-purple-light" },
    followup:     { label: t("types.followup"),     color: "bg-sky/20 text-sky" },
    checkup:      { label: t("types.checkup"),      color: "bg-emerald-400/20 text-emerald-400" },
    emergency:    { label: t("types.emergency"),    color: "bg-red-400/20 text-red-400" },
  };

  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [statusTab, setStatusTab] = useState("all");
  const [search, setSearch] = useState("");
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(1);
  useEffect(() => { setCurrentPage(1); }, [search, statusTab]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppt, setNewAppt] = useState({
    patientId: "p1", doctorId: "d1", date: "", time: "", type: "consultation", notes: "",
  });
  const [apptErrors, setApptErrors] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return appointments
      .filter((a) => {
        const matchStatus = statusTab === "all" || a.status === statusTab;
        const matchSearch =
          a.patientName.toLowerCase().includes(search.toLowerCase()) ||
          a.doctorName.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchSearch;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [appointments, statusTab, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleAddAppointment = () => {
    const errs: Record<string, string> = {};
    if (!validateRequired(newAppt.date)) errs.date = t("errorRequired");
    else {
      const today = new Date().toISOString().split("T")[0];
      if (newAppt.date < today) errs.date = t("errorPastDate");
    }
    if (!validateRequired(newAppt.time)) errs.time = t("errorRequired");
    if (Object.keys(errs).length > 0) { setApptErrors(errs); return; }
    setApptErrors({});
    const patient = rawPatientsData.find((p) => p.id === newAppt.patientId);
    const doctor = rawDoctorsData.find((d) => d.id === newAppt.doctorId);
    if (!patient || !doctor) return;
    const appt: Appointment = {
      id: `a${Date.now()}`,
      patientId: newAppt.patientId,
      patientName: patient.name,
      doctorId: newAppt.doctorId,
      doctorName: doctor.name,
      date: newAppt.date,
      time: newAppt.time,
      duration: 30,
      type: newAppt.type,
      status: "pending",
      notes: newAppt.notes,
      clinicId: "c1",
    };
    setAppointments((prev) => [appt, ...prev]);
    toast(t("addedSuccess"));
    setShowAddModal(false);
    setNewAppt({ patientId: "p1", doctorId: "d1", date: "", time: "", type: "consultation", notes: "" });
    setApptErrors({});
  };

  const fmt = (d: string) => formatDate(d, locale, calendarType);

  const buildReminderMsg = (appt: Appointment) => {
    const patient = rawPatientsData.find((p) => p.id === appt.patientId);
    const dateStr = fmt(appt.date);
    if (locale === "ar") {
      return `مرحباً ${appt.patientName}، نود تذكيركم بموعدكم مع ${appt.doctorName} بتاريخ ${dateStr} الساعة ${appt.time}.`;
    }
    if (locale === "uz") {
      return `Hurmatli ${appt.patientName}, ${dateStr} soat ${appt.time} da ${appt.doctorName} bilan uchrashuvingiz bor.`;
    }
    return `Hello ${appt.patientName}, reminder: appointment with ${appt.doctorName} on ${dateStr} at ${appt.time}.`;
  };

  const tabLabel = (tab: string) =>
    tab === "all" ? t("all") : STATUS_CONFIG[tab]?.label ?? tab;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
          <p className="text-ink-muted text-sm mt-1">{t("subtitle")}</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-purple hover:bg-purple-dark text-white text-sm font-medium rounded-xl transition-colors shadow-purple"
        >
          <Plus className="w-4 h-4" />
          {t("addAppointment")}
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full bg-ink-light border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-purple/50 transition-colors"
          />
        </div>
        <div className="flex gap-1 bg-ink-light border border-white/8 rounded-xl p-1 overflow-x-auto">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                statusTab === tab ? "bg-purple text-white" : "text-ink-muted hover:text-white"
              }`}
            >
              {tabLabel(tab)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Appointments list */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 bg-ink-light border border-white/8 rounded-2xl">
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
              <Calendar className="w-7 h-7 text-ink-muted" />
            </div>
            <p className="text-white font-medium text-sm">{t("noData")}</p>
            <p className="text-ink-muted text-xs">{t("noDataHint")}</p>
          </div>
        ) : (
          paginated.map((appt) => {
            const status = STATUS_CONFIG[appt.status] ?? STATUS_CONFIG.pending;
            const type = TYPE_CONFIG[appt.type] ?? TYPE_CONFIG.consultation;
            return (
              <motion.div key={appt.id} variants={cardVariants} whileHover={{ x: 2 }} className="bg-ink-light border border-white/8 rounded-2xl p-4 hover:border-white/15 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-purple/20 flex items-center justify-center shrink-0">
                    <span className="text-purple-light text-sm font-bold">
                      {appt.patientName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <p className="text-white font-semibold">{appt.patientName}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Stethoscope className="w-3.5 h-3.5 text-ink-muted" />
                          <p className="text-ink-muted text-sm">{appt.doctorName}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 shrink-0">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${type.color}`}>{type.label}</span>
                        <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                          {status.label}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">
                      <div className="flex items-center gap-1.5 text-ink-muted text-xs">
                        <Calendar className="w-3.5 h-3.5" />
                        {fmt(appt.date)}
                      </div>
                      <div className="flex items-center gap-1.5 text-ink-muted text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        {appt.time}
                      </div>
                      <div className="flex items-center gap-1.5 text-ink-muted text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        {appt.duration} {t("minutes")}
                      </div>
                      {appt.notes && (
                        <div className="flex items-center gap-1.5 text-ink-muted text-xs">
                          <FileText className="w-3.5 h-3.5" />
                          <span className="truncate max-w-[200px]">{appt.notes}</span>
                        </div>
                      )}
                      {(() => {
                        const patient = rawPatientsData.find((p) => p.id === appt.patientId);
                        return patient?.phone ? (
                          <WhatsAppButton
                            phone={patient.phone}
                            message={buildReminderMsg(appt)}
                          />
                        ) : null;
                      })()}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 bg-ink-light border border-white/8 rounded-2xl">
          <p className="text-ink-muted text-xs">
            {tc("showing")} {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filtered.length)} {tc("of")} {filtered.length} {tc("records")}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-ink-muted hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => totalPages <= 5 || Math.abs(p - currentPage) <= 2)
              .map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                    page === currentPage
                      ? "bg-purple text-white"
                      : "bg-white/5 text-ink-muted hover:bg-white/10"
                  }`}
                >
                  {page}
                </button>
              ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-ink-muted hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Add Appointment Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink-light border border-white/10 rounded-2xl w-full max-w-md"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky/20 rounded-xl">
                    <CalendarPlus className="w-5 h-5 text-sky" />
                  </div>
                  <h2 className="text-white font-bold">{t("newAppointment")}</h2>
                </div>
                <button onClick={() => setShowAddModal(false)} className="p-1.5 text-ink-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("patient")} *</label>
                  <select
                    value={newAppt.patientId}
                    onChange={(e) => setNewAppt((p) => ({ ...p, patientId: e.target.value }))}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50"
                  >
                    {rawPatientsData.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("doctor")} *</label>
                  <select
                    value={newAppt.doctorId}
                    onChange={(e) => setNewAppt((p) => ({ ...p, doctorId: e.target.value }))}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50"
                  >
                    {rawDoctorsData.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("date")} *</label>
                    <input type="date" value={newAppt.date}
                      onChange={(e) => {
                        setNewAppt((p) => ({ ...p, date: e.target.value }));
                        if (apptErrors.date) setApptErrors((p) => ({ ...p, date: "" }));
                      }}
                      className={`w-full bg-white/5 border rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none [color-scheme:dark] transition-colors ${apptErrors.date ? "border-red-400/60" : "border-white/8 focus:border-purple/50"}`}
                    />
                    {apptErrors.date && <p className="text-red-400 text-xs mt-1">{apptErrors.date}</p>}
                  </div>
                  <div>
                    <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("time")} *</label>
                    <input type="time" value={newAppt.time}
                      onChange={(e) => {
                        setNewAppt((p) => ({ ...p, time: e.target.value }));
                        if (apptErrors.time) setApptErrors((p) => ({ ...p, time: "" }));
                      }}
                      className={`w-full bg-white/5 border rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none [color-scheme:dark] transition-colors ${apptErrors.time ? "border-red-400/60" : "border-white/8 focus:border-purple/50"}`}
                    />
                    {apptErrors.time && <p className="text-red-400 text-xs mt-1">{apptErrors.time}</p>}
                  </div>
                </div>
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("type")}</label>
                  <select
                    value={newAppt.type}
                    onChange={(e) => setNewAppt((p) => ({ ...p, type: e.target.value }))}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50"
                  >
                    <option value="consultation">{t("types.consultation")}</option>
                    <option value="followup">{t("types.followup")}</option>
                    <option value="checkup">{t("types.checkup")}</option>
                    <option value="emergency">{t("types.emergency")}</option>
                  </select>
                </div>
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("notes")}</label>
                  <textarea
                    value={newAppt.notes}
                    onChange={(e) => setNewAppt((p) => ({ ...p, notes: e.target.value }))}
                    rows={2}
                    placeholder={t("notesPlaceholder")}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-purple/50 resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <button onClick={() => { setShowAddModal(false); setApptErrors({}); }} className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors border border-white/10">
                    {t("cancel")}
                  </button>
                  <button onClick={handleAddAppointment} className="flex-1 py-2.5 bg-purple hover:bg-purple-dark text-white text-sm font-medium rounded-xl transition-colors">
                    {t("save")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
