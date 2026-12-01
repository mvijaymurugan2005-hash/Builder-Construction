/**
 * Builds a clean click-to-chat WhatsApp URL using a configurable number.
 * Automatically strips formatting characters and falls back cleanly if placeholder.
 */
export function buildWhatsAppUrl(
  rawNumber: string,
  message?: string,
  serviceTitle?: string
): string {
  const digits = rawNumber.replace(/[^\d]/g, "");
  const cleanNumber = digits.length >= 7 ? digits : "91XXXXXXXXXX";

  const finalMessage = serviceTitle
    ? `Hello, I would like to enquire about your "${serviceTitle}" service.`
    : message || "Hello, I would like to schedule a corporate consultation.";

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(finalMessage)}`;
}
