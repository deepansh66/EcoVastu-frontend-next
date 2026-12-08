import { pageMeta } from "@/lib/seo";
import { reviewsHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Reviews | EcoVastu Spaces — Google & Facebook Reviews, In the Clients' Own Words", description: "We do not collect reviews on our own page — clients write them on Google and Facebook, where we cannot edit a word. Here is what is already there.", path: "/reviews" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: reviewsHtml }} />
    </>
  );
}
