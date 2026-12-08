import { pageMeta, blogJsonLd } from "@/lib/seo";
import { blogSouthHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "South Facing House Vastu — Myths, Facts and a Practical Guide | EcoVastu Spaces", description: "Why direction alone never decides — and what actually does", path: "/blog/south-facing-house", type: "article" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["south-facing-house"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogSouthHtml }} />
    </>
  );
}
