import { pageMeta } from "@/lib/seo";
import { blogListHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Knowledge Hub | EcoVastu Spaces — Chandigarh Ready Home Check, Flat Direction, Mandir Direction, Choosing a Vastu Consultant & South-Facing Homes", description: "Articles from the Vastu Knowledge Hub — Chandigarh / Tricity ready home Vastu check without demolition, how to check your home's direction correctly, where the home mandir should be placed, and how to choose a Vastu consultant.", path: "/blog" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: blogListHtml }} />
    </>
  );
}
