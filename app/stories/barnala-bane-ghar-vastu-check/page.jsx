import { storiesBarnalaBaneGharVastuCheckHtml } from "@/lib/previewHtml";
import { pageMeta, storyJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Barnala ke ready home ka Vastu check \u2014 bina tod-phod | EcoVastu Spaces \u2014 Client Story", description: "Barnala ke ready home ka Vastu check bina tod-phod: exact direction measurement, practical remedies, client ke words mein. EcoVastu Spaces, 30+ years of practice. WhatsApp +91 77107 88800.", path: "/stories/barnala-bane-ghar-vastu-check" });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storyJsonLd["barnala-bane-ghar-vastu-check"]) }} />
      <div dangerouslySetInnerHTML={{ __html: storiesBarnalaBaneGharVastuCheckHtml }} />
    </>
  );
}
