"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

interface WhatsAppButtonProps {
  whatsappNumber: string;
  defaultMessage: string;
  serviceTitle?: string;
}

export function WhatsAppButton({
  whatsappNumber,
  defaultMessage,
  serviceTitle,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(whatsappNumber, defaultMessage, serviceTitle);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full border border-gold/40 bg-navy px-4 py-3 text-white shadow-xl transition-all duration-300 hover:border-gold hover:bg-charcoal"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="hidden pr-1 text-xs font-semibold uppercase tracking-[0.14em] text-white sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
