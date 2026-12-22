import { blogChandigarhReadyHomeVastuCheckHtml } from "@/lib/previewHtml";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Chandigarh / Tricity Ready Home Vastu Check \u2014 Without Unnecessary Demolition | EcoVastu Spaces", description: "Searching for a Vastu consultant near you in Chandigarh, Mohali or Panchkula? How a ready home or flat is checked first without demolition — main door, kitchen, toilet, bedroom and centre. Rajiv Garg, Principal Consultant, 30+ years of practice. WhatsApp +91 77107 88800.", path: "/blog/chandigarh-ready-home-vastu-check", type: "article", image: "https://www.ecovastuspaces.com/images/blog-chandigarh-luxury-v4.webp", imageAlt: "Illustrative luxury ready-home living room design concept with large windows", imageWidth: 1024, imageHeight: 683 });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["chandigarh-ready-home-vastu-check"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogChandigarhReadyHomeVastuCheckHtml }} />
    </>
  );
}
