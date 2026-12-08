import { pageMeta } from "@/lib/seo";
import { svcBuildHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Design + Build | EcoVastu Spaces", description: "One team from design to construction — map, interiors and execution together.", path: "/services/design-build" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: svcBuildHtml }} />
    </>
  );
}
