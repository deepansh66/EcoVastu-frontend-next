import { reviewsHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Client Reviews | EcoVastu Spaces", description: "Client reviews are on Google and Facebook — read them there, in the clients' own words.", path: "/reviews" });

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "WebPage", "@id": "https://www.ecovastuspaces.com/reviews#webpage", "url": "https://www.ecovastuspaces.com/reviews", "name": "Client Reviews | EcoVastu Spaces", "isPartOf": {"@id": "https://www.ecovastuspaces.com/#website"}, "about": {"@id": "https://www.ecovastuspaces.com/#business"}, "publisher": {"@id": "https://www.ecovastuspaces.com/#business"}, "inLanguage": ["en", "hi"]}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ecovastuspaces.com/"}, {"@type": "ListItem", "position": 2, "name": "Client Reviews", "item": "https://www.ecovastuspaces.com/reviews"}]}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: reviewsHtml }} />
    </>
  );
}
