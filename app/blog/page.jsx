import { pageMeta } from "@/lib/seo";
import { blogListHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Knowledge Hub (Blog) | EcoVastu Spaces", description: "Simple Vastu articles by Rajiv Garg: ready-home check, flat direction, mandir place, choosing a consultant and south-facing homes — practical, without fear.", path: "/blog" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: blogListHtml }} />
    </>
  );
}
