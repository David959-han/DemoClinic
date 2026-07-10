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
  address: "Riyadh, Al-Malaz District",
  phone: "+966 11 123 45 67",
  email: "info@democlinic.sa",
  workStart: "08:00",
  workEnd: "18:00",
  days: ["mo", "tu", "we", "th", "fr"],
};

const defaultProfile = {
  fullName: "Dr. Ahmad Al-Khalidi",
  email: "dr.khalidi@democlinic.sa",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function SettingsPage() {
  const t = useTranslations("settings");
  const tw = useTranslations("whatsapp");
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>("clinic");
  const [saving, setSaving] = useState(false);
  const [clinicForm, setClinicForm] = useState(defaultClinic);
  const [profileForm, setProfileForm] = useState(defaultProfile);
  const [notifWhatsapp, setNotifWhatsapp] = useState(true);
  const [notifSms, setNotifSms] = useState(false);
  const [notifEmail, setNotifEmail] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CLINIC_KEY);
      if (saved) setClinicForm(JSON.parse(saved));
      const savedProfile = localStorage.getItem(PROFILE_KEY);
      if (savedProfile) {
        const p = JSON.parse(savedProfile);
        setProfileForm((prev) => ({ ...prev, fullName: p.fullName, email: p.email }));
      }
      const savedNotif = localStorage.getItem("notif_channels");
      if (savedNotif) {
        const n = JSON.parse(savedNotif);
        setNotifWhatsapp(n.whatsapp ?? true);
        setNotifSms(n.sms ?? false);
        setNotifEmail(n.email ?? true);
      }
    } catch {}
  }, []);

  const saveNotifChannels = (wa: boolean, sms: boolean, email: boolean) => {
    localStorage.setItem("notif_channels", JSON.stringify({ whatsapp: wa, sms, email }));
  };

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
                  placeholder="+966 50 000 00 00"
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

            <div className="border-t border-white/8 pt-5">
              <label className={labelClass}>{tw("channels")}</label>
              <div className="space-y-3">
                {(
                  [
                    { key: "whatsapp", label: tw("channelWhatsapp"), value: notifWhatsapp, color: "emerald", set: (v: boolean) => { setNotifWhatsapp(v); saveNotifChannels(v, notifSms, notifEmail); } },
                    { key: "sms",      label: tw("channelSms"),      value: notifSms,      color: "sky",     set: (v: boolean) => { setNotifSms(v);      saveNotifChannels(notifWhatsapp, v, notifEmail); } },
                    { key: "email",    label: tw("channelEmail"),     value: notifEmail,    color: "purple",  set: (v: boolean) => { setNotifEmail(v);     saveNotifChannels(notifWhatsapp, notifSms, v); } },
                  ] as const
                ).map(({ key, label, value, color, set }) => (
                  <div key={key} className="flex items-center justify-between bg-white/3 border border-white/6 rounded-xl px-4 py-3">
                    <span className="text-sm text-white">{label}</span>
                    <button
                      type="button"
                      onClick={() => set(!value)}
                      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                        value
                          ? color === "emerald" ? "bg-emerald-500" : color === "sky" ? "bg-sky" : "bg-purple"
                          : "bg-white/10"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                          value ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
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
