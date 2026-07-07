"use client";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useToast } from "@/components/ui/Toast";
import {
  X, CreditCard, TrendingUp, Clock, AlertCircle,
  CheckCircle, FileText, User, CalendarDays,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import rawInvoicesData from "@/data/invoices.json";

type InvoiceItem = { desc: string; price: number };
type Invoice = {
  id: string; invoiceNo: string; patientId: string; patientName: string;
  doctorId: string; amount: number; date: string; dueDate: string;
  paymentMethod: string | null; status: string; clinicId: string; items: InvoiceItem[];
};

const initialInvoices: Invoice[] = rawInvoicesData as Invoice[];

const MONTHS: Record<string, string[]> = {
  uz: ["Yan","Feb","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],
  en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  ar: ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
};

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const rowVariants = { hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } };

const PAGE_SIZE = 10;

export default function BillingPage() {
  const t = useTranslations("billing");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { toast } = useToast();
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [statusTab, setStatusTab] = useState("all");
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => { setCurrentPage(1); }, [statusTab]);

  const STATUS_CONFIG: Record<string, { label: string; color: string; dot: string; icon: typeof CheckCircle }> = {
    paid:      { label: t("status.paid"),      color: "bg-emerald-400/20 text-emerald-400", dot: "bg-emerald-400", icon: CheckCircle },
    pending:   { label: t("status.pending"),   color: "bg-amber-400/20 text-amber-400",     dot: "bg-amber-400", icon: Clock },
    overdue:   { label: t("status.overdue"),   color: "bg-red-400/20 text-red-400",          dot: "bg-red-400", icon: AlertCircle },
    cancelled: { label: t("status.cancelled"), color: "bg-gray-400/20 text-gray-400",        dot: "bg-gray-400", icon: X },
  };

  const METHOD_LABELS: Record<string, string> = {
    payme: t("methods.payme"),
    click: t("methods.click"),
    cash: t("methods.cash"),
    card: t("methods.card"),
    insurance: t("methods.insurance"),
  };

  const formatDate = (d: string) => {
    const date = new Date(d + "T00:00:00");
    const day = date.getDate().toString().padStart(2, "0");
    const month = (MONTHS[locale] ?? MONTHS.en)[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const formatAmount = (amount: number) =>
    `${amount.toLocaleString("ru-RU")} ${t("currencyUnit")}`;

  const filtered = useMemo(() => {
    if (statusTab === "all") return invoices;
    return invoices.filter((i) => i.status === statusTab);
  }, [invoices, statusTab]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const totals = useMemo(() => {
    const total = invoices.reduce((s, i) => s + i.amount, 0);
    const paid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
    const pending = invoices.filter((i) => i.status === "pending").reduce((s, i) => s + i.amount, 0);
    const overdue = invoices.filter((i) => i.status === "overdue").reduce((s, i) => s + i.amount, 0);
    return { total, paid, pending, overdue };
  }, [invoices]);

  const markAsPaid = (id: string) => {
    setInvoices((prev) => prev.map((i) => i.id === id ? { ...i, status: "paid", paymentMethod: "cash" } : i));
    if (selectedInvoice?.id === id) {
      setSelectedInvoice((prev) => prev ? { ...prev, status: "paid", paymentMethod: "cash" } : null);
    }
    toast(t("markedSuccess"));
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{t("title")}</h1>
          <p className="text-ink-muted text-sm mt-1">{t("subtitle")}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-purple hover:bg-purple-dark text-white text-sm font-medium rounded-xl transition-colors shadow-purple">
          <CreditCard className="w-4 h-4" />
          {t("createInvoice")}
        </button>
      </motion.div>

      {/* Summary cards */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: t("totalRevenue"),    value: totals.total,   icon: TrendingUp,  color: "text-white",         iconBg: "bg-purple/20",        iconColor: "text-purple-light" },
          { label: t("status.paid"),     value: totals.paid,    icon: CheckCircle, color: "text-emerald-400",   iconBg: "bg-emerald-400/20",   iconColor: "text-emerald-400" },
          { label: t("status.pending"),  value: totals.pending, icon: Clock,       color: "text-amber-400",     iconBg: "bg-amber-400/20",     iconColor: "text-amber-400" },
          { label: t("status.overdue"),  value: totals.overdue, icon: AlertCircle, color: "text-red-400",       iconBg: "bg-red-400/20",       iconColor: "text-red-400" },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-ink-light border border-white/8 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`p-2 rounded-lg ${card.iconBg}`}>
                  <Icon className={`w-4 h-4 ${card.iconColor}`} />
                </div>
              </div>
              <p className={`text-lg font-bold ${card.color}`}>{formatAmount(card.value)}</p>
              <p className="text-ink-muted text-xs mt-0.5">{card.label}</p>
            </div>
          );
        })}
      </motion.div>

      {/* Status tabs */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="flex gap-1 bg-ink-light border border-white/8 rounded-xl p-1 w-fit overflow-x-auto">
        {["all", "paid", "pending", "overdue"].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusTab(tab)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${statusTab === tab ? "bg-purple text-white" : "text-ink-muted hover:text-white"}`}
          >
            {tab === "all" ? t("all") : STATUS_CONFIG[tab]?.label ?? tab}
          </button>
        ))}
      </motion.div>

      {/* Table */}
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="bg-ink-light/50 border border-white/8 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {[t("columnInvoice"), t("patient"), t("amount"), t("date"), t("columnDueDate"), t("paymentMethod"), t("columnStatus")].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-ink-muted text-xs font-semibold uppercase tracking-wider">{h}</th>
                ))}
                <th className="text-right px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
                        <CreditCard className="w-7 h-7 text-ink-muted" />
                      </div>
                      <p className="text-white font-medium text-sm">{t("noData")}</p>
                      <p className="text-ink-muted text-xs">{t("noDataHint")}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((invoice) => {
                  const status = STATUS_CONFIG[invoice.status] ?? STATUS_CONFIG.pending;
                  return (
                    <motion.tr
                      key={invoice.id}
                      variants={rowVariants}
                      onClick={() => setSelectedInvoice(invoice)}
                      className="border-b border-white/4 hover:bg-white/4 transition-colors cursor-pointer"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-purple-light shrink-0" />
                          <span className="text-white text-sm font-mono">{invoice.invoiceNo}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3"><p className="text-white text-sm">{invoice.patientName}</p></td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-white text-sm font-semibold">{formatAmount(invoice.amount)}</span>
                      </td>
                      <td className="px-4 py-3 text-ink-muted text-sm hidden sm:table-cell">{formatDate(invoice.date)}</td>
                      <td className="px-4 py-3 text-ink-muted text-sm hidden lg:table-cell">{formatDate(invoice.dueDate)}</td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-ink-muted text-sm">
                          {invoice.paymentMethod ? METHOD_LABELS[invoice.paymentMethod] ?? invoice.paymentMethod : "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedInvoice(invoice); }}
                          className="px-3 py-1.5 bg-white/5 hover:bg-purple/20 text-ink-muted hover:text-purple-light rounded-lg text-xs transition-all"
                        >
                          {t("view")}
                        </button>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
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

      {/* Invoice Detail Modal */}
      <AnimatePresence>
        {selectedInvoice && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedInvoice(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink-light border border-white/10 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-purple/20 rounded-xl">
                    <FileText className="w-5 h-5 text-purple-light" />
                  </div>
                  <div>
                    <h2 className="text-white font-bold">{selectedInvoice.invoiceNo}</h2>
                    <p className="text-ink-muted text-xs">{t("invoiceDetails")}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedInvoice(null)} className="p-1.5 text-ink-muted hover:text-white hover:bg-white/5 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <User className="w-3.5 h-3.5 text-ink-muted" />
                      <p className="text-ink-muted text-[10px] font-medium uppercase tracking-wider">{t("patient")}</p>
                    </div>
                    <p className="text-white text-sm font-medium">{selectedInvoice.patientName}</p>
                  </div>
                  <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <CalendarDays className="w-3.5 h-3.5 text-ink-muted" />
                      <p className="text-ink-muted text-[10px] font-medium uppercase tracking-wider">{t("date")}</p>
                    </div>
                    <p className="text-white text-sm font-medium">{formatDate(selectedInvoice.date)}</p>
                  </div>
                  <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <CalendarDays className="w-3.5 h-3.5 text-ink-muted" />
                      <p className="text-ink-muted text-[10px] font-medium uppercase tracking-wider">{t("columnDueDate")}</p>
                    </div>
                    <p className="text-white text-sm font-medium">{formatDate(selectedInvoice.dueDate)}</p>
                  </div>
                  <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                    <div className="flex items-center gap-1.5 mb-1">
                      <CreditCard className="w-3.5 h-3.5 text-ink-muted" />
                      <p className="text-ink-muted text-[10px] font-medium uppercase tracking-wider">{t("paymentMethod")}</p>
                    </div>
                    <p className="text-white text-sm font-medium">
                      {selectedInvoice.paymentMethod ? METHOD_LABELS[selectedInvoice.paymentMethod] : "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/3 rounded-xl border border-white/5">
                  <span className="text-ink-muted text-sm">{t("columnStatus")}</span>
                  <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_CONFIG[selectedInvoice.status]?.color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_CONFIG[selectedInvoice.status]?.dot}`} />
                    {STATUS_CONFIG[selectedInvoice.status]?.label}
                  </span>
                </div>

                <div>
                  <p className="text-white text-sm font-semibold mb-2">{t("items")}</p>
                  <div className="space-y-2">
                    {selectedInvoice.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-white/3 rounded-xl border border-white/5">
                        <span className="text-white text-sm">{it.desc}</span>
                        <span className="text-white text-sm font-semibold">{formatAmount(it.price)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between p-3 mt-2 bg-purple/10 rounded-xl border border-purple/20">
                    <span className="text-white font-semibold">{t("subtotal")}</span>
                    <span className="text-purple-light font-bold text-lg">{formatAmount(selectedInvoice.amount)}</span>
                  </div>
                </div>

                {selectedInvoice.status !== "paid" && selectedInvoice.status !== "cancelled" && (
                  <button
                    onClick={() => markAsPaid(selectedInvoice.id)}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    {t("markAsPaid")}
                  </button>
                )}
                {selectedInvoice.status === "paid" && (
                  <div className="flex items-center justify-center gap-2 py-3 bg-emerald-400/10 border border-emerald-400/20 rounded-xl">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 text-sm font-semibold">{t("paidConfirmed")}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
