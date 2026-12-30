"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/tracking";

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  source: "servicio" | "maquinaria" | "repuesto" | "contacto";
  itemLabel: string;
  className?: string;
}

export function WhatsAppButton({
  message,
  label = "Cotizar por WhatsApp",
  source,
  itemLabel,
  className = "",
}: WhatsAppButtonProps) {
  const url = buildWhatsAppUrl(message);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ source, itemLabel })}
      className={
        className ||
        "inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-5 py-3.5 text-center text-sm font-black text-black transition hover:bg-[#ffca28]"
      }
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
