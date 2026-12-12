import { pageMeta, faqJsonLd } from "@/lib/seo";
import { faqHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "FAQ | EcoVastu Spaces — Built Homes, Flats, Kitchens, Plots and Shops", description: "Twenty real questions families ask — wrong-direction kitchens and toilets, flats and rented homes, uneven plots, west-facing plots, shops and more, answered straight.", path: "/faq" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: faqHtml }} />
    </>
  );
}
