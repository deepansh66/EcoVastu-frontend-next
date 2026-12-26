import { servicesConsultationHtml } from "@/lib/previewHtml";
import { pageMeta, serviceEntities } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Consultation | EcoVastu Spaces", description: "A complete Vastu check of the home, office or factory you already use — on-site in Punjab, online anywhere in India and abroad.", path: "/services/consultation" });

const jsonLd = {"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://www.ecovastuspaces.com/services/consultation#webpage","url":"https://www.ecovastuspaces.com/services/consultation","name":"Vastu Consultation | EcoVastu Spaces","isPartOf":{"@id":"https://www.ecovastuspaces.com/#website"},"about":{"@id":"https://www.ecovastuspaces.com/#business"},"publisher":{"@id":"https://www.ecovastuspaces.com/#business"},"inLanguage":["en","hi"],"mainEntity":{"@id":"https://www.ecovastuspaces.com/services/consultation#service"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.ecovastuspaces.com/"},{"@type":"ListItem","position":2,"name":"Vastu Consultation","item":"https://www.ecovastuspaces.com/services/consultation"}]},serviceEntities["consultation"]]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: servicesConsultationHtml }} />
    </>
  );
}
