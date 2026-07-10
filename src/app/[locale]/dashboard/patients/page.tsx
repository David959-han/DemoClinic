"use client";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useCalendar } from "@/context/CalendarContext";
import { formatDate } from "@/utils/dateFormat";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { useToast } from "@/components/ui/Toast";
import {
  Search,
  Plus,
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Droplets,
  Calendar,
  Activity,
  AlertTriangle,
  Eye,
  UserPlus,
  Users,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import rawPatientsData from "@/data/patients.json";
import { validateRequired, validateEmail, validatePhone, validateAge, validateMinLength } from "@/utils/validate";

type Patient = {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  gender: string;
  birthDate: string;
  address: string;
  bloodType: string;
  lastVisit: string;
  nextAppointment: string | null;
  totalVisits: number;
  status: string;
  medicalHistory: string;
  allergies: string;
  doctorId: string;
  clinicId: string;
};

const initialPatients: Patient[] = rawPatientsData as Patient[];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const rowVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

const AVATAR_COLORS = [
  "bg-purple",
  "bg-sky-dark",
  "bg-emerald-600",
  "bg-amber-600",
  "bg-rose-600",
  "bg-indigo-600",
];

export default function PatientsPage() {
  const t = useTranslations("patients");
  const locale = useLocale();
  const { calendarType } = useCalendar();
  const tc = useTranslations("common");
  const { toast } = useToast();
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState<"all" | "male" | "female">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    gender: "male",
    bloodType: "A+",
    address: "",
  });
  const [patientErrors, setPatientErrors] = useState<Record<string, string>>({});
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(1);
  useEffect(() => { setCurrentPage(1); }, [search, genderFilter, statusFilter]);

  const [editPatient, setEditPatient] = useState<Patient | null>(null);
  const [editForm, setEditForm] = useState({ name: "", phone: "", email: "", age: "", gender: "male", bloodType: "A+", address: "" });
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.phone.includes(search);
      const matchGender = genderFilter === "all" || p.gender === genderFilter;
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      return matchSearch && matchGender && matchStatus;
    });
  }, [patients, search, genderFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const stats = useMemo(() => {
    const total = patients.length;
    const active = patients.filter((p) => p.status === "active").length;
    const inactive = patients.filter((p) => p.status === "inactive").length;
    const thisMonth = patients.filter((p) => {
      const d = new Date(p.lastVisit);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
    return { total, active, inactive, thisMonth };
  }, [patients]);

  const handleAddPatient = () => {
    const errs: Record<string, string> = {};
    if (!validateRequired(newPatient.name)) errs.name = t("errorRequired");
    else if (!validateMinLength(newPatient.name, 2)) errs.name = t("errorNameMin");
    if (!validateRequired(newPatient.phone)) errs.phone = t("errorRequired");
    else if (!validatePhone(newPatient.phone)) errs.phone = t("errorPhone");
    if (newPatient.email && !validateEmail(newPatient.email)) errs.email = t("errorEmail");
    if (newPatient.age && !validateAge(parseInt(newPatient.age))) errs.age = t("errorAge");
    if (Object.keys(errs).length > 0) { setPatientErrors(errs); return; }
    setPatientErrors({});
    const p: Patient = {
      id: `p${Date.now()}`,
      name: newPatient.name,
      phone: newPatient.phone,
      email: newPatient.email,
      age: parseInt(newPatient.age) || 0,
      gender: newPatient.gender,
      birthDate: "",
      address: newPatient.address,
      bloodType: newPatient.bloodType,
      lastVisit: new Date().toISOString().split("T")[0],
      nextAppointment: null,
      totalVisits: 0,
      status: "active",
      medicalHistory: "",
      allergies: "",
      doctorId: "d1",
      clinicId: "c1",
    };
    setPatients((prev) => [p, ...prev]);
    toast(t("addedSuccess"));
    setShowAddModal(false);
    setNewPatient({ name: "", phone: "", email: "", age: "", gender: "male", bloodType: "A+", address: "" });
    setPatientErrors({});
  };

  const handleEditOpen = (patient: Patient) => {
    setEditPatient(patient);
    setEditForm({
      name: patient.name,
      phone: patient.phone,
      email: patient.email,
      age: String(patient.age),
      gender: patient.gender,
      bloodType: patient.bloodType,
      address: patient.address,
    });
    setEditErrors({});
  };

  const handleEditSave = () => {
    const errs: Record<string, string> = {};
    if (!validateRequired(editForm.name)) errs.name = t("errorRequired");
    else if (!validateMinLength(editForm.name, 2)) errs.name = t("errorNameMin");
    if (!validateRequired(editForm.phone)) errs.phone = t("errorRequired");
    else if (!validatePhone(editForm.phone)) errs.phone = t("errorPhone");
    if (editForm.email && !validateEmail(editForm.email)) errs.email = t("errorEmail");
    if (editForm.age && !validateAge(parseInt(editForm.age))) errs.age = t("errorAge");
    if (Object.keys(errs).length > 0) { setEditErrors(errs); return; }
    setPatients((prev) =>
      prev.map((p) =>
        p.id === editPatient!.id
          ? { ...p, ...editForm, age: parseInt(editForm.age) || p.age }
          : p
      )
    );
    toast(t("editedSuccess"));
    setEditPatient(null);
    setEditErrors({});
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setPatients((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    toast(t("deletedSuccess"));
    setDeleteTarget(null);
    if (selectedPatient?.id === deleteTarget.id) setSelectedPatient(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
          <p className="text-ink-muted text-sm mt-1">{t("subtitle")}</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-purple hover:bg-purple-dark text-white text-sm font-medium rounded-xl transition-colors shadow-purple"
        >
          <Plus className="w-4 h-4" />
          {t("addPatient")}
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {[
          { label: t("totalPatients"), value: stats.total, color: "text-white" },
          { label: t("status.active"), value: stats.active, color: "text-emerald-400" },
          { label: t("status.inactive"), value: stats.inactive, color: "text-red-400" },
          { label: t("thisMonth"), value: stats.thisMonth, color: "text-sky" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-ink-light border border-white/8 rounded-xl p-4 text-center"
          >
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-ink-muted text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex flex-wrap gap-3 items-center"
      >
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full bg-ink-light border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-purple/50 transition-colors"
          />
        </div>
        <div className="flex gap-1 bg-ink-light border border-white/8 rounded-xl p-1">
          {(["all", "male", "female"] as const).map((g) => (
            <button
              key={g}
              onClick={() => setGenderFilter(g)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                genderFilter === g
                  ? "bg-purple text-white"
                  : "text-ink-muted hover:text-white"
              }`}
            >
              {g === "all" ? t("all") : g === "male" ? t("male") : t("female")}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-ink-light border border-white/8 rounded-xl p-1">
          {(["all", "active", "inactive"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                statusFilter === s
                  ? "bg-purple text-white"
                  : "text-ink-muted hover:text-white"
              }`}
            >
              {s === "all" ? t("all") : s === "active" ? t("status.active") : t("status.inactive")}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-ink-light/50 border border-white/8 rounded-2xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider">{t("columnPatient")}</th>
                <th className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider hidden sm:table-cell">{t("columnPhone")}</th>
                <th className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider hidden md:table-cell">{t("columnAgeGender")}</th>
                <th className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">{t("columnBlood")}</th>
                <th className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">{t("columnLastVisit")}</th>
                <th className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider">{t("columnStatus")}</th>
                <th className="text-right px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider">{t("columnActions")}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                        <Users className="w-7 h-7 text-ink-muted" />
                      </div>
                      <p className="text-white font-medium text-sm">{t("noData")}</p>
                      <p className="text-ink-muted text-xs">{t("noDataHint")}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((patient, idx) => (
                  <motion.tr
                    key={patient.id}
                    variants={rowVariants}
                    onClick={() => setSelectedPatient(patient)}
                    className="border-b border-white/4 hover:bg-white/4 transition-colors cursor-pointer group"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${
                            AVATAR_COLORS[idx % AVATAR_COLORS.length]
                          }`}
                        >
                          {patient.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{patient.name}</p>
                          <p className="text-ink-muted text-xs">{patient.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink-muted text-sm hidden sm:table-cell">{patient.phone}</td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div>
                        <p className="text-white text-sm">{patient.age} {t("yearsOld")}</p>
                        <p className="text-ink-muted text-xs">{patient.gender === "male" ? t("male") : t("female")}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-sky text-sm font-semibold">{patient.bloodType}</span>
                    </td>
                    <td className="px-4 py-3 text-ink-muted text-sm hidden lg:table-cell">
                      {formatDate(patient.lastVisit, locale, calendarType)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                          patient.status === "active"
                            ? "bg-emerald-400/20 text-emerald-400"
                            : "bg-red-400/20 text-red-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            patient.status === "active" ? "bg-emerald-400" : "bg-red-400"
                          }`}
                        />
                        {patient.status === "active" ? t("status.active") : t("status.inactive")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedPatient(patient); }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/5 hover:bg-purple/20 text-ink-muted hover:text-purple-light rounded-lg text-xs transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">{t("view")}</span>
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleEditOpen(patient); }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/5 hover:bg-amber-400/20 text-ink-muted hover:text-amber-400 rounded-lg text-xs transition-all"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">{tc("edit")}</span>
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setDeleteTarget(patient); }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/5 hover:bg-red-400/20 text-ink-muted hover:text-red-400 rounded-lg text-xs transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">{tc("delete")}</span>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
            <p className="text-ink-muted text-xs">
              {tc("showing")} {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filtered.length)} {tc("of")} {filtered.length} {tc("records")}
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg text-ink-muted hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => totalPages <= 5 || Math.abs(p - currentPage) <= 2)
                .map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                      currentPage === page ? "bg-purple text-white" : "text-ink-muted hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg text-ink-muted hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedPatient && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPatient(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink-light border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between p-5 border-b border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-purple flex items-center justify-center text-white font-bold text-lg">
                    {selectedPatient.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg">{selectedPatient.name}</h2>
                    <p className="text-ink-muted text-sm">
                      {selectedPatient.age} {t("yearsOld")} • {selectedPatient.gender === "male" ? t("male") : t("female")} •{" "}
                      <span className="text-sky font-semibold">{selectedPatient.bloodType}</span>
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 mt-1 text-xs font-medium px-2.5 py-0.5 rounded-full ${
                        selectedPatient.status === "active"
                          ? "bg-emerald-400/20 text-emerald-400"
                          : "bg-red-400/20 text-red-400"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${selectedPatient.status === "active" ? "bg-emerald-400" : "bg-red-400"}`} />
                      {selectedPatient.status === "active" ? t("status.active") : t("status.inactive")}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPatient(null)}
                  className="p-1.5 text-ink-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Info grid */}
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Phone, label: t("phone"), value: selectedPatient.phone },
                    { icon: Mail, label: t("email"), value: selectedPatient.email },
                    { icon: MapPin, label: t("address"), value: selectedPatient.address },
                    { icon: Calendar, label: t("birthDate"), value: formatDate(selectedPatient.birthDate, locale, calendarType) },
                    { icon: Activity, label: t("totalVisits"), value: `${selectedPatient.totalVisits}` },
                    { icon: Calendar, label: t("lastVisit"), value: formatDate(selectedPatient.lastVisit, locale, calendarType) },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="bg-white/3 rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="w-3.5 h-3.5 text-ink-muted" />
                          <p className="text-ink-muted text-[10px] font-medium uppercase tracking-wider">{item.label}</p>
                        </div>
                        <p className="text-white text-sm font-medium">{item.value || "—"}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Medical info */}
                <div className="space-y-3">
                  <div className="bg-white/3 rounded-xl p-4 border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-purple-light" />
                      <p className="text-white text-sm font-semibold">{t("medicalHistory")}</p>
                    </div>
                    <p className="text-ink-muted text-sm">{selectedPatient.medicalHistory || "—"}</p>
                  </div>
                  <div className="bg-white/3 rounded-xl p-4 border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <p className="text-white text-sm font-semibold">{t("allergies")}</p>
                    </div>
                    <p className={`text-sm ${!selectedPatient.allergies ? "text-ink-muted" : "text-amber-400 font-medium"}`}>
                      {selectedPatient.allergies || "—"}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-purple hover:bg-purple-dark text-white text-sm font-medium rounded-xl transition-colors">
                    <Calendar className="w-4 h-4" />
                    {t("nextAppointment")}
                  </button>
                  <WhatsAppButton
                    phone={selectedPatient!.phone}
                    size="md"
                    className="flex-1 justify-center"
                  />
                  <button
                    onClick={() => { setSelectedPatient(null); handleEditOpen(selectedPatient!); }}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-amber-400/10 hover:bg-amber-400/20 text-amber-400 text-sm font-medium rounded-xl transition-colors border border-amber-400/20"
                  >
                    <Pencil className="w-4 h-4" />
                    {tc("edit")}
                  </button>
                  <button
                    onClick={() => { setDeleteTarget(selectedPatient); setSelectedPatient(null); }}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-400/10 hover:bg-red-400/20 text-red-400 text-sm font-medium rounded-xl transition-colors border border-red-400/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Patient Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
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
                  <div className="p-2 bg-purple/20 rounded-xl">
                    <UserPlus className="w-5 h-5 text-purple-light" />
                  </div>
                  <h2 className="text-white font-bold">{t("addPatient")}</h2>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-1.5 text-ink-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { key: "name", label: `${t("name")} *`, placeholder: t("name") },
                    { key: "phone", label: `${t("phone")} *`, placeholder: "+966 50 000 00 00" },
                    { key: "email", label: t("email"), placeholder: "email@example.com" },
                    { key: "age", label: t("age"), placeholder: "25" },
                    { key: "address", label: t("address"), placeholder: t("address") },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="text-ink-muted text-xs font-medium block mb-1.5">{field.label}</label>
                      <input
                        value={newPatient[field.key as keyof typeof newPatient]}
                        onChange={(e) => {
                          setNewPatient((prev) => ({ ...prev, [field.key]: e.target.value }));
                          if (patientErrors[field.key]) setPatientErrors((prev) => ({ ...prev, [field.key]: "" }));
                        }}
                        placeholder={field.placeholder}
                        className={`w-full bg-white/5 border rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-ink-muted focus:outline-none transition-colors ${
                          patientErrors[field.key] ? "border-red-400/60 focus:border-red-400/80" : "border-white/8 focus:border-purple/50"
                        }`}
                      />
                      {patientErrors[field.key] && (
                        <p className="text-red-400 text-xs mt-1">{patientErrors[field.key]}</p>
                      )}
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("gender")}</label>
                      <select
                        value={newPatient.gender}
                        onChange={(e) => setNewPatient((prev) => ({ ...prev, gender: e.target.value }))}
                        className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50"
                      >
                        <option value="male">{t("male")}</option>
                        <option value="female">{t("female")}</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("bloodType")}</label>
                      <select
                        value={newPatient.bloodType}
                        onChange={(e) => setNewPatient((prev) => ({ ...prev, bloodType: e.target.value }))}
                        className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50"
                      >
                        {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((bt) => (
                          <option key={bt} value={bt}>{bt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => { setShowAddModal(false); setPatientErrors({}); }}
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors border border-white/10"
                  >
                    {tc("cancel")}
                  </button>
                  <button
                    onClick={handleAddPatient}
                    className="flex-1 py-2.5 bg-purple hover:bg-purple-dark text-white text-sm font-medium rounded-xl transition-colors"
                  >
                    {tc("save")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Patient Modal */}
      <AnimatePresence>
        {editPatient && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => { setEditPatient(null); setEditErrors({}); }}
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
                  <div className="p-2 bg-amber-400/20 rounded-xl">
                    <Pencil className="w-5 h-5 text-amber-400" />
                  </div>
                  <h2 className="text-white font-bold">{t("editPatient")}</h2>
                </div>
                <button
                  onClick={() => { setEditPatient(null); setEditErrors({}); }}
                  className="p-1.5 text-ink-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { key: "name", label: `${t("name")} *`, placeholder: t("name") },
                    { key: "phone", label: `${t("phone")} *`, placeholder: "+966 50 000 00 00" },
                    { key: "email", label: t("email"), placeholder: "email@example.com" },
                    { key: "age", label: t("age"), placeholder: "25" },
                    { key: "address", label: t("address"), placeholder: t("address") },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="text-ink-muted text-xs font-medium block mb-1.5">{field.label}</label>
                      <input
                        value={editForm[field.key as keyof typeof editForm]}
                        onChange={(e) => {
                          setEditForm((prev) => ({ ...prev, [field.key]: e.target.value }));
                          if (editErrors[field.key]) setEditErrors((prev) => ({ ...prev, [field.key]: "" }));
                        }}
                        placeholder={field.placeholder}
                        className={`w-full bg-white/5 border rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-ink-muted focus:outline-none transition-colors ${
                          editErrors[field.key] ? "border-red-400/60 focus:border-red-400/80" : "border-white/8 focus:border-purple/50"
                        }`}
                      />
                      {editErrors[field.key] && (
                        <p className="text-red-400 text-xs mt-1">{editErrors[field.key]}</p>
                      )}
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("gender")}</label>
                      <select
                        value={editForm.gender}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, gender: e.target.value }))}
                        className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50"
                      >
                        <option value="male">{t("male")}</option>
                        <option value="female">{t("female")}</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("bloodType")}</label>
                      <select
                        value={editForm.bloodType}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, bloodType: e.target.value }))}
                        className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50"
                      >
                        {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((bt) => (
                          <option key={bt} value={bt}>{bt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => { setEditPatient(null); setEditErrors({}); }}
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors border border-white/10"
                  >
                    {tc("cancel")}
                  </button>
                  <button
                    onClick={handleEditSave}
                    className="flex-1 py-2.5 bg-amber-400 hover:bg-amber-500 text-ink text-sm font-bold rounded-xl transition-colors"
                  >
                    {tc("save")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setDeleteTarget(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink-light border border-white/10 rounded-2xl w-full max-w-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-red-400/20 rounded-xl shrink-0">
                  <Trash2 className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h2 className="text-white font-bold">{t("deletePatient")}</h2>
                  <p className="text-ink-muted text-sm mt-0.5">
                    <span className="text-white font-medium">{deleteTarget.name}</span>
                  </p>
                </div>
              </div>
              <p className="text-ink-muted text-sm mb-6">
                {tc("confirm")}?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteTarget(null)}
                  className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors border border-white/10"
                >
                  {tc("cancel")}
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-bold rounded-xl transition-colors"
                >
                  {tc("delete")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
