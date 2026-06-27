"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Search, X, Star, Users, Clock, Phone, Mail, Activity, Calendar } from "lucide-react";
import rawDoctorsData from "@/data/doctors.json";

type Doctor = {
  id: string; name: string; specialization: string; experience: number;
  phone: string; email: string; rating: number; patientsCount: number;
  schedule: string; status: string; avatar: null; clinicId: string; bio: string;
};

const doctors: Doctor[] = rawDoctorsData as Doctor[];

const AVATAR_COLORS = [
  "from-purple to-purple-light", "from-sky-dark to-sky",
  "from-emerald-600 to-emerald-400", "from-amber-600 to-amber-400",
  "from-rose-600 to-rose-400", "from-indigo-600 to-indigo-400",
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={`w-3.5 h-3.5 ${star <= Math.floor(rating) ? "text-amber-400 fill-amber-400" : "text-white/20"}`} />
      ))}
      <span className="text-white text-xs font-semibold ml-1">{rating}</span>
    </div>
  );
}

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const cardVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function DoctorsPage() {
  const t = useTranslations("doctors");
  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const STATUS_CONFIG: Record<string, { label: string; color: string; dot: string }> = {
    available: { label: t("status.available"), color: "bg-emerald-400/20 text-emerald-400", dot: "bg-emerald-400" },
    busy:      { label: t("status.busy"),      color: "bg-amber-400/20 text-amber-400",   dot: "bg-amber-400" },
    off:       { label: t("status.off"),        color: "bg-gray-400/20 text-gray-400",     dot: "bg-gray-400" },
  };

  const filtered = useMemo(() => {
    if (!search) return doctors;
    return doctors.filter(
      (d) => d.name.toLowerCase().includes(search.toLowerCase()) ||
             d.specialization.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const stats = useMemo(() => ({
    total: doctors.length,
    available: doctors.filter((d) => d.status === "available").length,
    busy: doctors.filter((d) => d.status === "busy").length,
    off: doctors.filter((d) => d.status === "off").length,
  }), []);

  void locale;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
          <p className="text-ink-muted text-sm mt-1">{t("subtitle")}</p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: t("totalDoctors"),       value: stats.total,     color: "text-white" },
          { label: t("status.available"),   value: stats.available, color: "text-emerald-400" },
          { label: t("status.busy"),        value: stats.busy,      color: "text-amber-400" },
          { label: t("status.off"),         value: stats.off,       color: "text-gray-400" },
        ].map((s) => (
          <div key={s.label} className="bg-ink-light border border-white/8 rounded-xl p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-ink-muted text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full bg-ink-light border border-white/8 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-purple/50 transition-colors"
        />
      </motion.div>

      {/* Doctor cards grid */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((doctor, idx) => {
          const status = STATUS_CONFIG[doctor.status] ?? STATUS_CONFIG.available;
          return (
            <motion.div
              key={doctor.id}
              variants={cardVariants}
              whileHover={{ y: -4, scale: 1.01 }}
              className="bg-ink-light border border-white/8 rounded-2xl p-5 hover:border-purple/20 transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedDoctor(doctor)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${AVATAR_COLORS[idx % AVATAR_COLORS.length]} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                  {doctor.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status.dot} ${doctor.status === "available" ? "animate-pulse" : ""}`} />
                  {status.label}
                </span>
              </div>

              <div className="mb-3">
                <h3 className="text-white font-bold text-base">{doctor.name}</h3>
                <span className="inline-block mt-1 text-xs font-medium px-2.5 py-0.5 bg-purple/20 text-purple-light rounded-full">
                  {doctor.specialization}
                </span>
              </div>

              <div className="mb-3"><StarRating rating={doctor.rating} /></div>

              <div className="flex items-center gap-4 py-3 border-t border-b border-white/5 mb-3">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-ink-muted" />
                  <span className="text-white text-sm font-semibold">{doctor.patientsCount}</span>
                  <span className="text-ink-muted text-xs">{t("patientUnit")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-ink-muted" />
                  <span className="text-white text-sm font-semibold">{doctor.experience}</span>
                  <span className="text-ink-muted text-xs">{t("yearsExp")}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                <span className="text-ink-muted text-xs">{doctor.schedule}</span>
              </div>

              <button
                onClick={(e) => { e.stopPropagation(); setSelectedDoctor(doctor); }}
                className="w-full py-2 bg-white/5 hover:bg-purple/20 text-ink-muted hover:text-purple-light rounded-xl text-sm font-medium transition-all border border-white/5 hover:border-purple/20 group-hover:border-purple/20 group-hover:text-purple-light group-hover:bg-purple/10"
              >
                {t("viewProfile")}
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Doctor Profile Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDoctor(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink-light border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="h-20 bg-gradient-to-r from-purple/30 to-sky/20 rounded-t-2xl relative">
                <button onClick={() => setSelectedDoctor(null)} className="absolute top-4 right-4 p-1.5 bg-black/20 hover:bg-black/40 text-white rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-5 pb-5 -mt-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${AVATAR_COLORS[doctors.indexOf(selectedDoctor) % AVATAR_COLORS.length]} flex items-center justify-center text-white text-xl font-bold shadow-lg mb-3`}>
                  {selectedDoctor.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>

                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-white font-bold text-xl">{selectedDoctor.name}</h2>
                    <span className="inline-block mt-1 text-xs font-medium px-2.5 py-0.5 bg-purple/20 text-purple-light rounded-full">
                      {selectedDoctor.specialization}
                    </span>
                  </div>
                  <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_CONFIG[selectedDoctor.status]?.color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_CONFIG[selectedDoctor.status]?.dot}`} />
                    {STATUS_CONFIG[selectedDoctor.status]?.label}
                  </span>
                </div>

                <p className="text-ink-muted text-sm mb-4">{selectedDoctor.bio}</p>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white/3 rounded-xl p-3 text-center border border-white/5">
                    <p className="text-white font-bold text-xl">{selectedDoctor.patientsCount}</p>
                    <p className="text-ink-muted text-xs mt-0.5">{t("totalPatients")}</p>
                  </div>
                  <div className="bg-white/3 rounded-xl p-3 text-center border border-white/5">
                    <p className="text-white font-bold text-xl">{selectedDoctor.experience}</p>
                    <p className="text-ink-muted text-xs mt-0.5">{t("yearsExp")}</p>
                  </div>
                  <div className="bg-white/3 rounded-xl p-3 text-center border border-white/5">
                    <div className="flex items-center justify-center gap-0.5 mb-0.5">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <p className="text-white font-bold text-xl">{selectedDoctor.rating}</p>
                    </div>
                    <p className="text-ink-muted text-xs">{t("rating")}</p>
                  </div>
                </div>

                <div className="bg-white/3 rounded-xl p-4 border border-white/5 mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-purple-light" />
                    <p className="text-white text-sm font-semibold">{t("workSchedule")}</p>
                  </div>
                  <p className="text-ink-muted text-sm">{selectedDoctor.schedule}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-white/3 rounded-xl border border-white/5">
                    <Phone className="w-4 h-4 text-sky shrink-0" />
                    <span className="text-white text-sm">{selectedDoctor.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/3 rounded-xl border border-white/5">
                    <Mail className="w-4 h-4 text-sky shrink-0" />
                    <span className="text-white text-sm">{selectedDoctor.email}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
