import { storiesBedroomSafeZonesHtml } from "@/lib/previewHtml";
import { pageMeta, storyJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Master bedroom and safe in the wrong zones | EcoVastu Spaces \u2014 Client Story", description: "In this home, the couple's bedroom was being used in the North-East of the house, and the safe was kept in a light, high-movement zone — the opposite of…", path: "/stories/bedroom-safe-zones" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storyJsonLd["bedroom-safe-zones"]) }} />
      <div dangerouslySetInnerHTML={{ __html: storiesBedroomSafeZonesHtml }} />
    </>
  );
}
