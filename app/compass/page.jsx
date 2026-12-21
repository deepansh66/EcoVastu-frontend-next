import { compassHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Online Compass \u2014 Check Your Home Direction in Degrees | EcoVastu Spaces",
  description: "Free online compass by EcoVastu Spaces — open on your phone, hold it flat and see your live heading in degrees (0–360) for a quick Vastu direction check of your home, plot or office.",
  path: "/compass",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/compass#webpage",
      url: "https://www.ecovastuspaces.com/compass",
      name: "Online Compass — Check Your Home Direction in Degrees",
      description: "Free online compass showing a live heading in degrees for a quick direction check — confirm on the map before a final decision.",
      isPartOf: { "@id": "https://www.ecovastuspaces.com/#website" },
      about: { "@id": "https://www.ecovastuspaces.com/#business" },
      publisher: { "@id": "https://www.ecovastuspaces.com/#business" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.ecovastuspaces.com/" },
        { "@type": "ListItem", position: 2, name: "Online Compass", item: "https://www.ecovastuspaces.com/compass" },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: compassHtml }} />
    </>
  );
}
