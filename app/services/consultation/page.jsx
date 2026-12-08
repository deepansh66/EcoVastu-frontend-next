import { pageMeta } from "@/lib/seo";
import { svcConsultationHtml } from "@/lib/previewHtml";

export const metadata = pageMeta({ title: "Vastu Consultation | EcoVastu Spaces", description: "A complete Vastu check of the home, office or factory you already use — on-site in Punjab, online anywhere in India and abroad.", path: "/services/consultation" });

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: svcConsultationHtml }} />
    </>
  );
}
