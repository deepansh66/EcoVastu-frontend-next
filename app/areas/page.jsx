import { pageMeta } from "@/lib/seo";
import { areasHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Areas We Serve | EcoVastu Spaces — On-Site Across Punjab, Haryana, Himachal & Tricity, Online Across India & Abroad", description: "Where you live changes only how we reach you, never the method: 16 directions, an exact degree reading, a clear written report.", path: "/areas" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: areasHtml }} />
    </>
  );
}
