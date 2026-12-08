import { pageMeta } from "@/lib/seo";
import { storiesListHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Client Stories | EcoVastu Spaces — Cases: Kitchen–Toilet Wall, South Entrance Pada, Bedroom & Safe Zones, Mandir Corner", description: "A client story is different from a Knowledge Hub article: the article explains a topic, a client story walks through one job in full — the problem, what…", path: "/stories" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: storiesListHtml }} />
    </>
  );
}
