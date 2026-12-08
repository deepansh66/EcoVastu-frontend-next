import { pageMeta } from "@/lib/seo";
import { svcInteriorsHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Interior Design | EcoVastu Spaces", description: "Interiors that balance Vastu, premium looks and everyday comfort — one room or the whole home.", path: "/services/interior-design" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: svcInteriorsHtml }} />
    </>
  );
}
