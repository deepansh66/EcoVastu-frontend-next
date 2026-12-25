import { homeHtml } from "@/lib/previewHtml";
import { pageMeta, homeJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Consultant in Tricity, Chandigarh, Ludhiana & Delhi NCR | EcoVastu Spaces", description: "Vastu consultation, house maps and interiors in Tricity, Punjab, Haryana, Himachal and Delhi NCR (Online) — practical remedies first, no unnecessary demolition. +91 77107 88800.", path: "/" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: homeHtml }} />
    </>
  );
}
