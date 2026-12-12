import { pageMeta, homeJsonLd } from "@/lib/seo";
import { homeHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Consultant in Punjab | EcoVastu Spaces — Consultation, House Maps & Interiors", description: "Vastu consultant in Punjab — EcoVastu Spaces offers Vastu consultation for homes, offices & factories, Vastu house maps, interior design and on-site across Punjab, Haryana, Himachal and the Tricity, online across India and abroad. Practical remedies, no unnecessary demolition. Call +91 77107 88800.", path: "/" });

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-800.webp" imageSrcSet="/images/hero-480.webp 480w, /images/hero-800.webp 800w, /images/hero.webp 1200w" imageSizes="(max-width: 860px) 92vw, 470px" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: homeHtml }} />
    </>
  );
}
