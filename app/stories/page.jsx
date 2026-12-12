import { pageMeta, storiesJsonLd } from "@/lib/seo";
import { storiesListHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Client Stories | EcoVastu Spaces — Cases: Kitchen–Toilet Wall, South Entrance Pada, Bedroom & Safe Zones, Mandir Corner", description: "A client story is different from a Knowledge Hub article: the article explains a topic, a client story walks through one job in full — the problem, what…", path: "/stories" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storiesJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: storiesListHtml }} />
      <section><div className="wrap"><div className="note-box"><p data-en="Latest client story:" data-hi="Sabse nayi client story:">Sabse nayi client story:</p><p><a href="/stories/barnala-bane-ghar-vastu-check" data-en="Vastu check of a built home in Barnala — without demolition (Vipan Goyal, Barnala)" data-hi="Barnala ke bane ghar ka Vastu check — bina tod-phod (Vipan Goyal, Barnala)">Barnala ke bane ghar ka Vastu check — bina tod-phod (Vipan Goyal, Barnala)</a></p></div></div></section>
    </>
  );
}
