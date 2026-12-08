import { pageMeta } from "@/lib/seo";
import { storyBedroomHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Master bedroom and safe in the wrong zones | EcoVastu Spaces — Client Story", description: "In this home, the couple's bedroom was being used in the North-East of the house, and the safe was kept in a light, high-movement zone — the opposite of…", path: "/stories/bedroom-safe-zones" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: storyBedroomHtml }} />
    </>
  );
}
