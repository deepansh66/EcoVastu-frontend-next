"use client";
import { footerHtml } from "@/lib/previewHtml";

// Footer + floating WhatsApp button, copied verbatim from the approved preview
// (links rewritten to real routes by the port generator).
export default function SiteFooter() {
  return <div dangerouslySetInnerHTML={{ __html: footerHtml }} />;
}
