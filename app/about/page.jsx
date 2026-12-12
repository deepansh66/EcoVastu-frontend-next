import { pageMeta, aboutJsonLd } from "@/lib/seo";
import { aboutHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "About EcoVastu Spaces | Vastu Consultancy in Punjab — Rajiv Garg", description: "A Vastu consultancy in Punjab: consultation, house maps, interiors and design + build — on-site across Punjab, Haryana, Himachal and the Tricity, online across India and abroad.", path: "/about" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: aboutHtml }} />
    </>
  );
}
