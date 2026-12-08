import { pageMeta } from "@/lib/seo";
import { aboutHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "About EcoVastu Spaces | Vastu Consultancy in Punjab — Rajiv Garg", description: "A Vastu consultancy in Punjab: consultation, house maps, interiors and design + build — on-site across Punjab, online across India and abroad.", path: "/about" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: aboutHtml }} />
    </>
  );
}
