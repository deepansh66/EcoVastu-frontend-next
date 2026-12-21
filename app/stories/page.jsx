import { storiesHtml } from "@/lib/previewHtml";
import { pageMeta, storiesJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Client Stories | EcoVastu Spaces", description: "A client story is different from a Knowledge Hub article: the article explains a topic, a client story walks through one job in full — the problem, what…", path: "/stories" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storiesJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: storiesHtml }} />
    </>
  );
}
