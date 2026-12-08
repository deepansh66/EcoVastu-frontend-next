import { pageMeta, blogJsonLd } from "@/lib/seo";
import { blogMandirHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "In Which Direction Should the Mandir Be in Your Home? | EcoVastu Spaces", description: "Plan, centre & the space around the mandir — not a name alone", path: "/blog/mandir-direction", type: "article" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["mandir-direction"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogMandirHtml }} />
    </>
  );
}
