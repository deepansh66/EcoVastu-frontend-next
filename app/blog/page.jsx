import { pageMeta, blogListJsonLd } from "@/lib/seo";
import { blogListHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Knowledge Hub (Blog) | EcoVastu Spaces", description: "Simple Vastu blogs by Rajiv Garg: Chandigarh/Tricity ready-home and kitchen check, choosing a Mohali/Zirakpur flat, mandir direction and south-facing homes.", path: "/blog" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListJsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: blogListHtml }} />
    </>
  );
}
