import { pageMeta, blogJsonLd } from "@/lib/seo";
import { blogConsultantHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "How to Choose a Vastu Consultant in Punjab? | EcoVastu Spaces", description: "Site visit, written report & senior expert — the full checklist", path: "/blog/choose-vastu-consultant-punjab", type: "article" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["choose-vastu-consultant-punjab"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogConsultantHtml }} />
    </>
  );
}
