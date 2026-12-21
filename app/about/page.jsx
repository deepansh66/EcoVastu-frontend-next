import { aboutHtml } from "@/lib/previewHtml";
import { pageMeta, aboutJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "About EcoVastu Spaces | Vastu Consultancy in the Tricity \u2014 Rajiv Garg", description: "A Vastu consultancy in the Tricity: consultation, house maps, interiors — on-site across Tricity, Punjab, Haryana and Himachal, online across India and abroad.", path: "/about" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: aboutHtml }} />
    </>
  );
}
