import { pageMeta, blogJsonLd } from "@/lib/seo";
import { blogFlatHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Before You Book a Flat, Do Just This One Direction Check | EcoVastu Spaces", description: "Father sahab's message, the phone-compass trap & the 5-point booking checklist", path: "/blog/flat-direction-check", type: "article" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["flat-direction-check"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogFlatHtml }} />
    </>
  );
}
