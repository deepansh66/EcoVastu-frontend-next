import { areasHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Areas We Serve | EcoVastu Spaces", description: "On-site Vastu consultation across Tricity, Punjab, Haryana and Himachal; online across India and abroad. Barnala, Sangrur, Ludhiana and Chandigarh city pages.", path: "/areas" });

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "WebPage", "@id": "https://www.ecovastuspaces.com/areas#webpage", "url": "https://www.ecovastuspaces.com/areas", "name": "Areas We Serve | EcoVastu Spaces", "isPartOf": {"@id": "https://www.ecovastuspaces.com/#website"}, "about": {"@id": "https://www.ecovastuspaces.com/#business"}, "publisher": {"@id": "https://www.ecovastuspaces.com/#business"}, "inLanguage": ["en", "hi"]}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ecovastuspaces.com/"}, {"@type": "ListItem", "position": 2, "name": "Areas We Serve", "item": "https://www.ecovastuspaces.com/areas"}]}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: areasHtml }} />
    </>
  );
}
