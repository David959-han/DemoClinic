"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { useTranslations } from "next-intl";

type Tab = "clinic" | "profile";

const inputClass =
  "w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-purple/50 transition-colors";

const labelClass =
  "text-ink-muted text-xs font-semibold uppercase tracking-wider mb-2 block";

const DAY_KEYS = ["mo", "tu", "we", "th", "fr", "sa", "su"] as const;

const CLINIC_KEY = "clinic_settings";
const PROFILE_KEY = "profile_settings";

const defaultClinic = {
  name: "DemoClinic",
  address: "Toshkent, Chilonzor tumani",
  phone: "+998 71 123 45 67",
  email: "info@democlinic.uz",
  workStart: "08:00",
  workEnd: "18:00",
  days: ["mo", "tu", "we", "th", "fr"],
};

const defaultProfile = {
  fullName: "Dr. Jahongir Mahmudov",
  email: "mahmudov@democlinic.uz",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function SettingsPage() {
  const t = useTranslations("settings");
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>("clinic");
  const [saving, setSaving] = useState(false);
  const [clinicForm, setClinicForm] = useState(defaultClinic);
  const [profileForm, setProfileForm] = useState(defaultProfile);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CLINIC_KEY);
      if (saved) setClinicForm(JSON.parse(saved));
      const savedProfile = localStorage.getItem(PROFILE_KEY);
      if (savedProfile) {
        const p = JSON.parse(savedProfile);
        setProfileForm((prev) => ({ ...prev, fullName: p.fullName, email: p.email }));
      }
    } catch {}
  }, []);

  const handleSave = async () => {
    if (activeTab === "profile") {
      if (profileForm.newPassword && profileForm.newPassword !== profileForm.confirmPassword) {
        toast(t("passwordMismatch"), "error");
        return;
      }
    }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    if (activeTab === "clinic") {
      localStorage.setItem(CLINIC_KEY, JSON.stringify(clinicForm));
    } else {
      localStorage.setItem(PROFILE_KEY, JSON.stringify({ fullName: profileForm.fullName, email: profileForm.email }));
      setProfileForm((prev) => ({ ...prev, currentPassword: "", newPassword: "", confirmPassword: "" }));
    }
    setSaving(false);
    toast(t("saved"));
  };

  const toggleDay = (key: string) => {
    setClinicForm((prev) => ({
      ...prev,
      days: prev.days.includes(key)
        ? prev.days.filter((d) => d !== key)
        : [...prev.days, key],
    }));
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
        <p className="text-ink-muted text-sm mt-1">{t("subtitle")}</p>
      </motion.div>

      {/* Tab switcher */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="flex gap-2">
        {(["clinic", "profile"] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === tab ? "bg-purple text-white" : "bg-white/5 text-ink-muted hover:text-white hover:bg-white/10"
            }`}
          >
            {tab === "clinic" ? t("clinicTab") : t("profileTab")}
          </button>
        ))}
      </motion.div>

      {/* Form */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-ink-light border border-white/8 rounded-2xl p-6 space-y-5"
      >
        {activeTab === "clinic" ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className={labelClass}>{t("clinicName")}</label>
                <input
                  value={clinicForm.name}
                  onChange={(e) => setClinicForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="DemoClinic"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>{t("address")}</label>
                <input
                  value={clinicForm.address}
                  onChange={(e) => setClinicForm((p) => ({ ...p, address: e.target.value }))}
                  placeholder="Shahar, tuman"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t("phone")}</label>
                <input
                  value={clinicForm.phone}
                  onChange={(e) => setClinicForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+998 90 000 00 00"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t("email")}</label>
                <input
                  type="email"
                  value={clinicForm.email}
                  onChange={(e) => setClinicForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="info@clinic.uz"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t("workStart")}</label>
                <input
                  type="time"
                  value={clinicForm.workStart}
                  onChange={(e) => setClinicForm((p) => ({ ...p, workStart: e.target.value }))}
                  className={`${inputClass} [color-scheme:dark]`}
                />
              </div>
              <div>
                <label className={labelClass}>{t("workEnd")}</label>
                <input
                  type="time"
                  value={clinicForm.workEnd}
                  onChange={(e) => setClinicForm((p) => ({ ...p, workEnd: e.target.value }))}
                  className={`${inputClass} [color-scheme:dark]`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>{t("workDays")}</label>
              <div className="flex flex-wrap gap-2">
                {DAY_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleDay(key)}
                    className={`w-10 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
                      clinicForm.days.includes(key)
                        ? "bg-purple text-white"
                        : "bg-white/5 text-ink-muted hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {t(`days.${key}`)}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className={labelClass}>{t("fullName")}</label>
                <input
                  value={profileForm.fullName}
                  onChange={(e) => setProfileForm((p) => ({ ...p, fullName: e.target.value }))}
                  placeholder="Ism Familiya"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>{t("email")}</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="email@clinic.uz"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <p className="text-white text-sm font-semibold mb-4">{t("changePassword")}</p>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className={labelClass}>{t("currentPassword")}</label>
                  <input
                    type="password"
                    value={profileForm.currentPassword}
                    onChange={(e) => setProfileForm((p) => ({ ...p, currentPassword: e.target.value }))}
                    placeholder="••••••••"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t("newPassword")}</label>
                  <input
                    type="password"
                    value={profileForm.newPassword}
                    onChange={(e) => setProfileForm((p) => ({ ...p, newPassword: e.target.value }))}
                    placeholder="••••••••"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t("confirmPassword")}</label>
                  <input
                    type="password"
                    value={profileForm.confirmPassword}
                    onChange={(e) => setProfileForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                    placeholder="••••••••"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        <div className="pt-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-purple hover:bg-purple-dark text-white px-6 py-2.5 rounded-xl font-medium text-sm transition-colors flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}>
                  <Loader2 className="w-4 h-4" />
                </motion.div>
                {t("saving")}
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {t("save")}
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
