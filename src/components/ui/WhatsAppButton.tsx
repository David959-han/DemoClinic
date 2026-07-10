"use client";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phone: string;
  message?: string;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}

export function WhatsAppButton({
  phone,
  message = "",
  label,
  size = "sm",
  className = "",
}: WhatsAppButtonProps) {
  const cleanPhone = phone.replace(/\D/g, "");
  const href = `https://wa.me/${cleanPhone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

  const sizeClass =
    size === "sm"
      ? "px-2.5 py-1.5 text-xs gap-1.5"
      : "px-4 py-2.5 text-sm gap-2";

  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center font-medium rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-all ${sizeClass} ${className}`}
    >
      <MessageCircle className={iconSize} />
      {label && <span>{label}</span>}
    </a>
  );
}
