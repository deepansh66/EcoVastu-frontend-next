import { pageMeta } from "@/lib/seo";
import { servicesHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Services | EcoVastu Spaces — Consultation, House Maps, Interiors, Design + Build", description: "Four services. Pick the one that matches your home's stage — every one ends with a clear written report.", path: "/services" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: servicesHtml }} />
    </>
  );
}
