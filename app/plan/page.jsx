import { planHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Get Your Plot Plan | EcoVastu Spaces \u2014 Vastu Plan Concept for Your Plot", description: "For a new home on your plot — and for checking a plan you already have. Human-reviewed, with climate notes for your location.", path: "/plan" });

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "WebPage", "@id": "https://www.ecovastuspaces.com/plan#webpage", "url": "https://www.ecovastuspaces.com/plan", "name": "Get Your Plot Plan | EcoVastu Spaces", "isPartOf": {"@id": "https://www.ecovastuspaces.com/#website"}, "about": {"@id": "https://www.ecovastuspaces.com/#business"}, "publisher": {"@id": "https://www.ecovastuspaces.com/#business"}, "inLanguage": ["en", "hi"]}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ecovastuspaces.com/"}, {"@type": "ListItem", "position": 2, "name": "Get Your Plot Plan", "item": "https://www.ecovastuspaces.com/plan"}]}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: planHtml }} />
    </>
  );
}
