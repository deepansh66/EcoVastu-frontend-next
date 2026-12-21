import { privacyHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy | EcoVastu Spaces",
  description: "How EcoVastu Spaces uses website analytics and the details you send on WhatsApp or by phone. No sale of personal details.",
  path: "/privacy",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/privacy#webpage",
      url: "https://www.ecovastuspaces.com/privacy",
      name: "Privacy | EcoVastu Spaces",
      isPartOf: { "@id": "https://www.ecovastuspaces.com/#website" },
      about: { "@id": "https://www.ecovastuspaces.com/#business" },
      inLanguage: ["en", "hi"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.ecovastuspaces.com/" },
        { "@type": "ListItem", position: 2, name: "Privacy", item: "https://www.ecovastuspaces.com/privacy" },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: privacyHtml }} />
    </>
  );
}
