import { pageMeta, homeJsonLd } from "@/lib/seo";
import { homeHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Consultant in Punjab | EcoVastu Spaces — Consultation, House Maps & Interiors", description: "Vastu consultant in Punjab — EcoVastu Spaces offers Vastu consultation for homes, offices & factories, Vastu house maps, interior design and on-site across Punjab, Haryana, Himachal and the Tricity, online across India and abroad. Practical remedies, no unnecessary demolition. Call +91 77107 88800.", path: "/" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: homeHtml }} />
    </>
  );
}
