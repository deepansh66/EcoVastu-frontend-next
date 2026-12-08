import { pageMeta } from "@/lib/seo";
import { storySouthPadaHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "A South entrance on the wrong pada | EcoVastu Spaces — Client Story", description: "A buyer liked a South-facing home but was being told by everyone around him to reject it outright, only because it faced South. He came to us before…", path: "/stories/south-entrance-pada" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: storySouthPadaHtml }} />
    </>
  );
}
