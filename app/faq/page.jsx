import { pageMeta, faqJsonLd } from "@/lib/seo";
import { faqHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "FAQ | EcoVastu Spaces — Demolition, Fees, Online Consultation, South-Facing Homes", description: "The seven questions we hear most — demolition, online consultation, fees and south-facing homes.", path: "/faq" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: faqHtml }} />
    </>
  );
}
