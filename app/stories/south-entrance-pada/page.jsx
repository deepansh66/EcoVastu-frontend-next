import { storiesSouthEntrancePadaHtml } from "@/lib/previewHtml";
import { pageMeta, storyJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "A South entrance on the wrong pada | EcoVastu Spaces \u2014 Client Story", description: "A buyer liked a South-facing home but was being told by everyone around him to reject it outright, only because it faced South. He came to us before…", path: "/stories/south-entrance-pada" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storyJsonLd["south-entrance-pada"]) }} />
      <div dangerouslySetInnerHTML={{ __html: storiesSouthEntrancePadaHtml }} />
    </>
  );
}
