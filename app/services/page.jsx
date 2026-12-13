import { pageMeta, servicesJsonLd } from "@/lib/seo";
import { servicesHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Services | EcoVastu Spaces — Consultation, House Maps, Interiors, Design + Build", description: "Vastu consultation, house maps, interior design and design + build by EcoVastu Spaces — each with a clear written report. WhatsApp +91 77107 88800.", path: "/services" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: servicesHtml }} />
    </>
  );
}
