import { pageMeta, blogJsonLd } from "@/lib/seo";
import { blogSouthHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "South Facing House Vastu — Myths, Facts and a Practical Guide | EcoVastu Spaces", description: "South-facing house Vastu: direction alone never decides. Entrance pada, plan, light, ventilation and layout matter — practical guide by Rajiv Garg.", path: "/blog/south-facing-house", type: "article", image: "https://www.ecovastuspaces.com/images/blog-south-luxury-v3.webp", imageAlt: "Illustrative luxury south-facing home exterior design concept" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["south-facing-house"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogSouthHtml }} />
    </>
  );
}
