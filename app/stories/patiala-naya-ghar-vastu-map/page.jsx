import { storiesPatialaNayaGharVastuMapHtml } from "@/lib/previewHtml";
import { pageMeta, storyJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Patiala mein construction se pehle Vastu planning \u2014 map pehle, deewar baad mein | EcoVastu Spaces \u2014 Client Story", description: "Patiala ke south-facing plot par naya ghar Vastu ke according plan kiya gaya — entrance correct pad par, kitchen South-East, master bedroom South-West. EcoVastu Spaces, 30+ years of practice. WhatsApp +91 77107 88800.", path: "/stories/patiala-naya-ghar-vastu-map", type: "article", image: "https://www.ecovastuspaces.com/images/patiala-naya-ghar-vastu-map-v2.webp", imageAlt: "House map and compass checked for Vastu planning before construction", imageWidth: 900, imageHeight: 600 });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storyJsonLd["patiala-naya-ghar-vastu-map"]) }} />
      <div dangerouslySetInnerHTML={{ __html: storiesPatialaNayaGharVastuMapHtml }} />
    </>
  );
}
