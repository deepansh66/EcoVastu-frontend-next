import { pageMeta } from "@/lib/seo";
import { storyKitchenHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Kitchen and toilet on one common wall | EcoVastu Spaces — Client Story", description: "In this built home, the kitchen and the toilet shared a single common wall — a layout the family had been worried about since moving in. They expected to…", path: "/stories/kitchen-toilet-wall" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: storyKitchenHtml }} />
    </>
  );
}
