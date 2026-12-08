import { pageMeta } from "@/lib/seo";
import { blogListHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Knowledge Hub | EcoVastu Spaces — Flat Direction Check, Mandir Direction, Choosing a Vastu Consultant & South-Facing Homes", description: "Articles from the Vastu Knowledge Hub — how to check your home's direction correctly, where the home mandir should be placed, how to choose a Vastu…", path: "/blog" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: blogListHtml }} />
    </>
  );
}
