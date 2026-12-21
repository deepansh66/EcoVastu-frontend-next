import { blogMandirDirectionHtml } from "@/lib/previewHtml";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "In Which Direction Should the Mandir Be in Your Home? | EcoVastu Spaces", description: "Where should the home mandir be? Check the full plan, centre and space around it — not one direction name alone. Practical guidance without demolition.", path: "/blog/mandir-direction", type: "article", image: "https://www.ecovastuspaces.com/images/blog-mandir-luxury-v3.webp", imageAlt: "Illustrative luxury marble home mandir corner design concept" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["mandir-direction"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogMandirDirectionHtml }} />
    </>
  );
}
