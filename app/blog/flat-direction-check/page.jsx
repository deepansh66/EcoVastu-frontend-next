import { blogFlatDirectionCheckHtml } from "@/lib/previewHtml";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Before You Book a Flat, Do Just This One Direction Check | EcoVastu Spaces", description: "Before booking a flat, check the entrance direction in degrees from the centre — phone-compass trap and 5-point checklist by Rajiv Garg, 30+ years of practice.", path: "/blog/flat-direction-check", type: "article", imageAlt: "Illustrative premium home exterior — direction check before booking a flat" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["flat-direction-check"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogFlatDirectionCheckHtml }} />
    </>
  );
}
