import { blogChooseVastuConsultantPunjabHtml } from "@/lib/previewHtml";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "How to Choose a Vastu Consultant in Punjab? | EcoVastu Spaces", description: "How to choose a Vastu consultant in Punjab: site visit, exact degree reading, written report, practical remedies and senior expert personally handling your case.", path: "/blog/choose-vastu-consultant-punjab", type: "article", image: "https://www.ecovastuspaces.com/images/blog-consultant-luxury-v3.webp", imageAlt: "Illustrative Vastu consultation desk with house plans and brass compass" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["choose-vastu-consultant-punjab"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogChooseVastuConsultantPunjabHtml }} />
    </>
  );
}
