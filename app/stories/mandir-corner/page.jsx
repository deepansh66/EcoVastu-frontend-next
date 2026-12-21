import { storiesMandirCornerHtml } from "@/lib/previewHtml";
import { pageMeta, storyJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Mandir in the wrong corner | EcoVastu Spaces \u2014 Client Story", description: "In this built home, the family had fixed the mandir in one corner after hearing just one direction's name — without checking the home's full plan. Daily…", path: "/stories/mandir-corner" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storyJsonLd["mandir-corner"]) }} />
      <div dangerouslySetInnerHTML={{ __html: storiesMandirCornerHtml }} />
    </>
  );
}
