import { pageMeta, homeJsonLd } from "@/lib/seo";
import { homeHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Consultant in Punjab | EcoVastu Spaces", description: "Vastu consultation, house maps and interiors in Punjab, Haryana, Himachal and Tricity — practical remedies first, no unnecessary demolition. +91 77107 88800.", path: "/" });

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/images/hero-480.webp" imageSrcSet="/images/hero-480.webp 480w, /images/hero-800.webp 800w, /images/hero-v2.webp 900w" imageSizes="(max-width: 860px) 50vw, 470px" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: homeHtml }} />
    </>
  );
}
