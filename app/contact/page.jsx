import { pageMeta, contactJsonLd } from "@/lib/seo";
import { contactHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Contact EcoVastu Spaces | Call or WhatsApp +91 77107 88800", description: "Book a consultation, ask about a house map, or get a direction checked — call or WhatsApp, whichever is easier.", path: "/contact" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: contactHtml }} />
    </>
  );
}
