import { pageMeta } from "@/lib/seo";
import { planHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Get Your Plot Plan | EcoVastu Spaces — Vastu Plan Concept for Your Plot", description: "For a new home on your plot — and for checking a plan you already have. Human-reviewed, with climate notes for your location.", path: "/plan" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: planHtml }} />
    </>
  );
}
