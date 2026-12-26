import { servicesHouseMapsHtml } from "@/lib/previewHtml";
import { pageMeta, serviceEntities } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu House Maps | EcoVastu Spaces", description: "A new home's map made before construction, on the Vastu grid of your plot's direction and size.", path: "/services/house-maps" });

const jsonLd = {"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://www.ecovastuspaces.com/services/house-maps#webpage","url":"https://www.ecovastuspaces.com/services/house-maps","name":"Vastu House Maps | EcoVastu Spaces","isPartOf":{"@id":"https://www.ecovastuspaces.com/#website"},"about":{"@id":"https://www.ecovastuspaces.com/#business"},"publisher":{"@id":"https://www.ecovastuspaces.com/#business"},"inLanguage":["en","hi"],"mainEntity":{"@id":"https://www.ecovastuspaces.com/services/house-maps#service"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.ecovastuspaces.com/"},{"@type":"ListItem","position":2,"name":"Vastu House Maps","item":"https://www.ecovastuspaces.com/services/house-maps"}]},serviceEntities["house-maps"]]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: servicesHouseMapsHtml }} />
    </>
  );
}
