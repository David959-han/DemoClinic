"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Pill, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { validateRequired } from "@/utils/validate";

export type MedForm = {
  name: string;
  category: string;
  stock: string;
  unit: string;
  unitPrice: string;
  supplier: string;
  expiryDate: string;
  status: string;
};

const EMPTY: MedForm = {
  name: "", category: "Antibiotik", stock: "", unit: "tabletka",
  unitPrice: "", supplier: "", expiryDate: "", status: "in-stock",
};

const CATEGORIES = [
  "Antibiotik", "Og'riq qoldiruvchi", "Diabet", "Oshqozon",
  "Vitamin", "Allergiya", "Yurak", "Nafas",
];

interface Props {
  isOpen: boolean;
  mode: "add" | "edit";
  initial?: MedForm | null;
  onClose: () => void;
  onSave: (med: MedForm) => void;
}

const inputCls = (err?: string) =>
  `w-full bg-white/5 border rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-ink-muted focus:outline-none transition-colors ${
    err ? "border-red-400/60 focus:border-red-400/80" : "border-white/8 focus:border-purple/50"
  }`;

export function PharmacyModal({ isOpen, mode, initial, onClose, onSave }: Props) {
  const t = useTranslations("pharmacy");
  const [form, setForm] = useState<MedForm>(EMPTY);
  const [errors, setErrors] = useState<Partial<MedForm>>({});

  useEffect(() => {
    if (isOpen) {
      setForm(initial ?? EMPTY);
      setErrors({});
    }
  }, [isOpen, initial]);

  const set = (key: keyof MedForm, val: string) => {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: "" }));
  };

  const handleSave = () => {
    const errs: Partial<MedForm> = {};
    if (!validateRequired(form.name)) errs.name = t("errorRequired");
    if (!validateRequired(form.stock) || isNaN(Number(form.stock)) || Number(form.stock) < 0)
      errs.stock = t("errorPositive");
    if (!validateRequired(form.unitPrice) || isNaN(Number(form.unitPrice)) || Number(form.unitPrice) < 0)
      errs.unitPrice = t("errorPositive");
    if (!validateRequired(form.supplier)) errs.supplier = t("errorRequired");
    if (!validateRequired(form.expiryDate)) errs.expiryDate = t("errorRequired");
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSave(form);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", damping: 24, stiffness: 300 }}
              className="w-full max-w-md bg-ink-light border border-white/10 rounded-2xl pointer-events-auto max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/5 sticky top-0 bg-ink-light z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple/20 rounded-xl">
                    <Pill className="w-5 h-5 text-purple-light" />
                  </div>
                  <h2 className="text-white font-bold">
                    {mode === "add" ? t("addMedication") : t("editMedication")}
                  </h2>
                </div>
                <button onClick={onClose} className="p-1.5 text-ink-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <div className="p-5 space-y-4">
                {/* Name */}
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("name")} *</label>
                  <input value={form.name} onChange={(e) => set("name", e.target.value)}
                    placeholder="Amoksitsillin 500mg" className={inputCls(errors.name)} />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Category */}
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("category")}</label>
                  <select value={form.category} onChange={(e) => set("category", e.target.value)}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {/* Stock + Unit */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("stock")} *</label>
                    <input type="number" min="0" value={form.stock} onChange={(e) => set("stock", e.target.value)}
                      placeholder="100" className={inputCls(errors.stock)} />
                    {errors.stock && <p className="text-red-400 text-xs mt-1">{errors.stock}</p>}
                  </div>
                  <div>
                    <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("unit")}</label>
                    <select value={form.unit} onChange={(e) => set("unit", e.target.value)}
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50">
                      {["tabletka","kapsul","qalam","ml","dona"].map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("price")} *</label>
                  <input type="number" min="0" value={form.unitPrice} onChange={(e) => set("unitPrice", e.target.value)}
                    placeholder="1500" className={inputCls(errors.unitPrice)} />
                  {errors.unitPrice && <p className="text-red-400 text-xs mt-1">{errors.unitPrice}</p>}
                </div>

                {/* Supplier */}
                <div>
                  <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("supplier")} *</label>
                  <input value={form.supplier} onChange={(e) => set("supplier", e.target.value)}
                    placeholder="PharmCo Uz" className={inputCls(errors.supplier)} />
                  {errors.supplier && <p className="text-red-400 text-xs mt-1">{errors.supplier}</p>}
                </div>

                {/* Expiry + Status */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("expiry")} *</label>
                    <input type="date" value={form.expiryDate} onChange={(e) => set("expiryDate", e.target.value)}
                      className={`${inputCls(errors.expiryDate)} [color-scheme:dark]`} />
                    {errors.expiryDate && <p className="text-red-400 text-xs mt-1">{errors.expiryDate}</p>}
                  </div>
                  <div>
                    <label className="text-ink-muted text-xs font-medium block mb-1.5">{t("status")}</label>
                    <select value={form.status} onChange={(e) => set("status", e.target.value)}
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-purple/50">
                      <option value="in-stock">{t("inStock")}</option>
                      <option value="low-stock">{t("lowStockBadge")}</option>
                      <option value="out-of-stock">{t("outOfStock")}</option>
                    </select>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button onClick={onClose}
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors border border-white/10">
                    ✕
                  </button>
                  <button onClick={handleSave}
                    className="flex-1 py-2.5 bg-purple hover:bg-purple-dark text-white text-sm font-medium rounded-xl transition-colors flex items-center justify-center gap-2">
                    <Save className="w-4 h-4" />
                    {mode === "add" ? t("addMedication") : t("editMedication")}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
