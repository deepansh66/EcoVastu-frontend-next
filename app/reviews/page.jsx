import { pageMeta } from "@/lib/seo";
import { reviewsHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Reviews | EcoVastu Spaces — Google & Facebook Reviews, In the Clients' Own Words", description: "Client reviews are on Google and Facebook — read them there, in the clients' own words.", path: "/reviews" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: reviewsHtml }} />
    </>
  );
}
