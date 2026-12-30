export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "584128597112";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "";
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
export const GOOGLE_ADS_WHATSAPP_LABEL =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || "";
export const HUBSPOT_PORTAL_ID =
  process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || "";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = WHATSAPP_NUMBER.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function trackWhatsAppClick(params: {
  source: "servicio" | "maquinaria" | "repuesto" | "contacto";
  itemLabel: string;
}) {
  if (typeof window === "undefined") return;

  // Meta Pixel
  if (window.fbq && META_PIXEL_ID) {
    window.fbq("track", "Contact", {
      content_category: params.source,
      content_name: params.itemLabel,
    });
  }

  // Google Analytics 4
  if (window.gtag && GA4_ID) {
    window.gtag("event", "whatsapp_click", {
      event_category: params.source,
      event_label: params.itemLabel,
    });
  }

  // Google Ads conversion
  if (window.gtag && GOOGLE_ADS_ID && GOOGLE_ADS_WHATSAPP_LABEL) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_WHATSAPP_LABEL}`,
    });
  }
}

export function trackLeadSubmit(source: string) {
  if (typeof window === "undefined") return;

  if (window.fbq && META_PIXEL_ID) {
    window.fbq("track", "Lead", { content_name: source });
  }

  if (window.gtag && GA4_ID) {
    window.gtag("event", "generate_lead", {
      event_category: "formulario",
      event_label: source,
    });
  }
}
