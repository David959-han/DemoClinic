"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Pill, AlertTriangle, Clock, DollarSign, Package, Pencil, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRole } from "@/components/dashboard/RoleContext";
import { useToast } from "@/components/ui/Toast";
import { PharmacyModal, type MedForm } from "@/components/dashboard/PharmacyModal";
import rawMedsData from "@/data/medications.json";

type Med = {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  unitPrice: number;
  supplier: string;
  expiryDate: string;
  status: string;
};

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

export default function PharmacyPage() {
  const t = useTranslations("pharmacy");
  const { role } = useRole();
  const { toast } = useToast();

  const [meds, setMeds] = useState<Med[]>(rawMedsData as Med[]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editingMed, setEditingMed] = useState<Med | null>(null);

  const canEdit = ["super-admin", "clinic-admin", "pharmacist"].includes(role);

  const stats = useMemo(() => {
    const lowStock = meds.filter((m) => m.status === "low-stock").length;
    const outOfStock = meds.filter((m) => m.status === "out-of-stock").length;
    const totalValue = meds.reduce((sum, m) => sum + m.stock * m.unitPrice, 0);
    return { total: meds.length, lowStock, outOfStock, totalValue };
  }, [meds]);

  const categories = useMemo(
    () => [...new Set(meds.map((m) => m.category))].sort(),
    [meds]
  );

  const filtered = useMemo(() => {
    return meds.filter((m) => {
      const matchSearch =
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.supplier.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "all" || m.category === category;
      return matchSearch && matchCat;
    });
  }, [meds, search, category]);

  const openAdd = () => {
    setEditingMed(null);
    setModalMode("add");
    setModalOpen(true);
  };

  const openEdit = (med: Med) => {
    setEditingMed(med);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm(t("deleteConfirm"))) return;
    setMeds((prev) => prev.filter((m) => m.id !== id));
    toast(t("deletedSuccess"));
  };

  const handleSave = (form: MedForm) => {
    if (modalMode === "add") {
      const newMed: Med = {
        id: `MED${Date.now()}`,
        name: form.name,
        category: form.category,
        stock: Number(form.stock),
        unit: form.unit,
        unitPrice: Number(form.unitPrice),
        supplier: form.supplier,
        expiryDate: form.expiryDate,
        status: form.status,
      };
      setMeds((prev) => [newMed, ...prev]);
      toast(t("addedSuccess"));
    } else if (editingMed) {
      setMeds((prev) =>
        prev.map((m) =>
          m.id === editingMed.id
            ? { ...m, name: form.name, category: form.category, stock: Number(form.stock),
                unit: form.unit, unitPrice: Number(form.unitPrice), supplier: form.supplier,
                expiryDate: form.expiryDate, status: form.status }
            : m
        )
      );
      toast(t("editedSuccess"));
    }
    setModalOpen(false);
  };

  const statusStyle = (status: string) => {
    if (status === "in-stock") return "bg-emerald-400/15 text-emerald-400";
    if (status === "low-stock") return "bg-amber-400/15 text-amber-400 animate-pulse";
    return "bg-red-400/15 text-red-400";
  };
  const statusLabel = (status: string) => {
    if (status === "in-stock") return t("inStock");
    if (status === "low-stock") return t("lowStockBadge");
    return t("outOfStock");
  };

  const toMedForm = (m: Med): MedForm => ({
    name: m.name, category: m.category, stock: String(m.stock), unit: m.unit,
    unitPrice: String(m.unitPrice), supplier: m.supplier, expiryDate: m.expiryDate, status: m.status,
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
          <p className="text-ink-muted text-sm mt-0.5">{t("subtitle", { count: meds.length })}</p>
        </div>
        {canEdit && (
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-purple hover:bg-purple/80 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            {t("addMedication")}
          </button>
        )}
      </motion.div>

      {/* Stat cards */}
      <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {[
          { icon: Package,       label: t("totalMeds"),    value: stats.total,                                  color: "text-purple-light", bg: "bg-purple/10" },
          { icon: AlertTriangle, label: t("lowStock"),     value: stats.lowStock,                               color: "text-amber-400",    bg: "bg-amber-400/10" },
          { icon: Clock,         label: t("expiringSoon"), value: stats.outOfStock,                             color: "text-red-400",      bg: "bg-red-400/10" },
          { icon: DollarSign,    label: t("totalValue"),   value: `${(stats.totalValue / 1_000_000).toFixed(1)}M`, color: "text-emerald-400",  bg: "bg-emerald-400/10" },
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

      {/* Search + filter */}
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
        <div className="flex gap-1.5 flex-wrap">
          {["all", ...categories].map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                category === cat ? "bg-purple text-white" : "bg-ink-light border border-white/8 text-ink-muted hover:text-white"
              }`}>
              {cat === "all" ? t("all") : cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="bg-ink-light/60 border border-white/8 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/8">
                {[t("name"), t("category"), t("stock"), t("price"), t("supplier"), t("expiry"), t("status"), ""].map((h, i) => (
                  <th key={i} className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                        <Pill className="w-7 h-7 text-ink-muted" />
                      </div>
                      <p className="text-white font-medium text-sm">{t("noData")}</p>
                      <p className="text-ink-muted text-xs">{t("noDataHint")}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((med, idx) => (
                  <tr key={med.id} className={`border-b border-white/4 hover:bg-white/3 transition-colors ${idx === filtered.length - 1 ? "border-b-0" : ""}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-purple/10 flex items-center justify-center shrink-0">
                          <Pill className="w-3.5 h-3.5 text-purple-light" />
                        </div>
                        <span className="text-white text-sm font-medium">{med.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink-muted text-sm">{med.category}</td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-semibold ${med.stock === 0 ? "text-red-400" : med.stock < 20 ? "text-amber-400" : "text-white"}`}>
                        {med.stock} {med.unit}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-muted text-sm">
                      {med.unitPrice.toLocaleString()} {t("currencyUnit")}
                    </td>
                    <td className="px-4 py-3 text-ink-muted text-sm">{med.supplier}</td>
                    <td className="px-4 py-3 text-ink-muted text-sm">{med.expiryDate}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle(med.status)}`}>
                        {statusLabel(med.status)}
                      </span>
                    </td>
                    {canEdit && (
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => openEdit(med)}
                            className="p-1.5 rounded-lg text-ink-muted hover:text-purple-light hover:bg-purple/10 transition-all"
                            title={t("editMedication")}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(med.id)}
                            className="p-1.5 rounded-lg text-ink-muted hover:text-red-400 hover:bg-red-400/10 transition-all"
                            title={t("deleteConfirm")}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      <PharmacyModal
        isOpen={modalOpen}
        mode={modalMode}
        initial={editingMed ? toMedForm(editingMed) : null}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
