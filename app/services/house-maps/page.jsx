import { pageMeta } from "@/lib/seo";
import { svcMapsHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu House Maps | EcoVastu Spaces", description: "A new home's map made before construction, on the Vastu grid of your plot's direction and size.", path: "/services/house-maps" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: svcMapsHtml }} />
    </>
  );
}
