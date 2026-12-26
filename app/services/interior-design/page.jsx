import { servicesInteriorDesignHtml } from "@/lib/previewHtml";
import { pageMeta, serviceEntities } from "@/lib/seo";

export const metadata = pageMeta({ title: "Interior Design | EcoVastu Spaces", description: "Interiors that balance Vastu, premium looks and everyday comfort — one room or the whole home.", path: "/services/interior-design" });

const jsonLd = {"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://www.ecovastuspaces.com/services/interior-design#webpage","url":"https://www.ecovastuspaces.com/services/interior-design","name":"Interior Design | EcoVastu Spaces","isPartOf":{"@id":"https://www.ecovastuspaces.com/#website"},"about":{"@id":"https://www.ecovastuspaces.com/#business"},"publisher":{"@id":"https://www.ecovastuspaces.com/#business"},"inLanguage":["en","hi"],"mainEntity":{"@id":"https://www.ecovastuspaces.com/services/interior-design#service"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.ecovastuspaces.com/"},{"@type":"ListItem","position":2,"name":"Interior Design","item":"https://www.ecovastuspaces.com/services/interior-design"}]},serviceEntities["interior-design"]]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: servicesInteriorDesignHtml }} />
    </>
  );
}
