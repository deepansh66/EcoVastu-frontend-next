// Dedicated intent signals only: no visitor-entered text, contact details,
// URLs with query strings, or claims that an enquiry was sent.
const ALLOWED_EVENTS = new Set([
  "click_call", "click_whatsapp", "consultation_start", "consultation_brief_ready",
  "west_checklist_click", "west_construction_click", "west_flat_comparison_click", "west_consultation_click", "west_call_click",
]);

export function contactIntent(href) {
  if (!href) return null;
  if (/^tel:/i.test(href)) return "click_call";
  if (/^whatsapp:/i.test(href)) return "click_whatsapp";
  try {
    const url = new URL(href);
    if (url.protocol === "https:" &&
      ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) {
      return "click_whatsapp";
    }
  } catch { /* not an external contact link */ }
  return null;
}

export function trackIntent(name) {
  if (!ALLOWED_EVENTS.has(name) || typeof window === "undefined" ||
      typeof window.gtag !== "function") return;
  // Site paths are fixed public routes. Omit query/hash, href, link text,
  // form fields, inferred customer details and any generated WhatsApp brief.
  try {
    const path = window.location.pathname;
    window.gtag("event", name, {
      page_path: path,
      page_location: window.location.origin + path,
      transport_type: "beacon",
    });
  } catch { /* analytics must never affect the visitor's action */ }
}
