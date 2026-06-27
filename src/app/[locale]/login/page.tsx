"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ContactModal } from "@/components/ui/ContactModal";
import { useToast } from "@/components/ui/Toast";
import {
  Activity, Eye, EyeOff, Lock, Mail, ArrowLeft,
  Users, CalendarCheck, TrendingUp, Shield,
} from "lucide-react";

const roleEmails: { label: string; color: string; role: string }[] = [
  { label: "admin@democlinic.com", color: "text-purple-light", role: "super-admin" },
  { label: "doctor@democlinic.com", color: "text-sky", role: "doctor" },
  { label: "reception@democlinic.com", color: "text-emerald-400", role: "receptionist" },
  { label: "nurse@democlinic.com", color: "text-pink-400", role: "nurse" },
  { label: "pharmacist@democlinic.com", color: "text-amber-400", role: "pharmacist" },
  { label: "lab@democlinic.com", color: "text-cyan-400", role: "lab-tech" },
];

const sideStatIcons = [Users, CalendarCheck, TrendingUp, Shield];
const sideStatValues = ["1,250+", "8,500+", "99.9%", "HIPAA"];
const sideStatColors = ["text-purple-light", "text-sky", "text-emerald-400", "text-amber-400"];

export default function LoginPage() {
  const t = useTranslations("auth");
  const tc = useTranslations("contact");
  const tn = useTranslations("nav");
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeRole, setActiveRole] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 1500);
  };

  const fillDemo = (index: number) => {
    setActiveRole(index);
    setEmail(roleEmails[index].label);
    setPassword("demo123");
    if (typeof window !== "undefined") {
      localStorage.setItem("demo_role", roleEmails[index].role);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex overflow-hidden">
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden">
        {/* Blobs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
          style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }}
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-[100px] opacity-15"
          style={{ background: "radial-gradient(circle, #38BDF8, transparent)" }}
          animate={{ scale: [1, 1.1, 1], y: [0, -20, 0] }}
          transition={{ duration: 11, repeat: Infinity, delay: 2 }}
        />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Top — Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 gradient-purple rounded-2xl flex items-center justify-center shadow-purple">
              <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-white font-bold text-xl">DemoClinic</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-extrabold mb-5 leading-snug">
              <span className="text-gradient">{t("brandTitle")}</span>
            </h2>
            <p className="text-cream-muted text-base leading-relaxed max-w-sm">
              {t("brandSubtitle")}
            </p>
          </motion.div>
        </div>

        {/* Middle — Stats */}
        <motion.div
          className="relative z-10 grid grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {sideStatIcons.map((Icon, i) => (
            <div key={i} className="bg-white/5 border border-white/8 rounded-2xl p-4 backdrop-blur-sm hover:bg-white/8 transition-colors">
              <Icon className={`w-5 h-5 ${sideStatColors[i]} mb-3`} />
              <div className={`text-2xl font-extrabold ${sideStatColors[i]} mb-0.5`}>{sideStatValues[i]}</div>
              <div className="text-cream-muted text-xs">{t(`sideStatLabels.${i}`)}</div>
            </div>
          ))}
        </motion.div>

        {/* Bottom */}
        <motion.div
          className="relative z-10 flex items-center gap-2 text-cream-muted text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Shield className="w-4 h-4 text-emerald-400" />
          {t("securityNote")}
        </motion.div>
      </div>

      {/* Right Panel — Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-cream relative">
        {/* Top bar */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-ink-muted hover:text-ink transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            {tn("home")}
          </Link>
          <LanguageSwitcher variant="light" />
        </div>

        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 gradient-purple rounded-xl flex items-center justify-center shadow-purple">
              <Activity className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-ink font-bold text-lg">DemoClinic</span>
          </div>

          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-ink mb-2">{t("loginTitle")}</h1>
            <p className="text-ink-muted text-sm">{t("loginSubtitle")}</p>
          </div>

          {/* Demo credentials */}
          <div className="mb-7 p-4 rounded-2xl bg-purple/8 border border-purple/20">
            <p className="text-xs font-bold text-purple mb-3 tracking-wide uppercase">
              ⚡ {t("demoCredentials")}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {roleEmails.map((r, i) => (
                <button
                  key={i}
                  onClick={() => fillDemo(i)}
                  className={`text-left flex flex-col gap-0.5 px-2.5 py-2 rounded-xl transition-all text-xs ${
                    activeRole === i
                      ? "bg-purple/20 border border-purple/30"
                      : "hover:bg-purple/10 border border-transparent"
                  }`}
                >
                  <span className="text-ink-muted font-mono text-[10px] truncate">{r.label.split("@")[0]}</span>
                  <span className={`font-semibold ${r.color}`}>{t(`roleLabels.${i}`)}</span>
                </button>
              ))}
            </div>
            <p className="text-ink-muted/60 text-[10px] mt-1 px-1">{t("autoFill")}: <span className="font-mono">demo123</span></p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-ink mb-2">{t("email")}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-ink-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@democlinic.com"
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-cream-dark focus:border-purple focus:ring-2 focus:ring-purple/20 outline-none transition-all bg-white text-ink text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink mb-2">{t("password")}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-ink-muted" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-cream-dark focus:border-purple focus:ring-2 focus:ring-purple/20 outline-none transition-all bg-white text-ink text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink transition-colors"
                >
                  {showPass ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-ink-muted">
                <input type="checkbox" className="rounded accent-purple" />
                {t("rememberMe")}
              </label>
              <button
                type="button"
                onClick={() => toast(tc("forgotInfo"))}
                className="text-sm text-purple hover:text-purple-dark font-medium transition-colors"
              >
                {t("forgotPassword")}
              </button>
            </div>

            <MagneticButton
              className="w-full gradient-purple text-white py-4 rounded-2xl font-bold text-base shadow-purple hover:opacity-90 transition-all relative overflow-hidden"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                  />
                  {t("loading")}
                </span>
              ) : (
                `${t("loginButton")} →`
              )}
            </MagneticButton>
          </form>

          <p className="text-center text-ink-muted text-xs mt-8">
            {t("support")}{" "}
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="text-purple font-semibold hover:underline"
            >
              {t("contactSupport")}
            </button>
          </p>
        </motion.div>
      </div>

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
