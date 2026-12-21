import { blogChooseFlatMohaliZirakpurVastuHtml } from "@/lib/previewHtml";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Which Flat to Choose in Mohali & Zirakpur? | EcoVastu", description: "Mohali, Zirakpur ya Panchkula mein do flat pasand aayein to Vastu se kaunsa choose karein — main door, kitchen, bedroom aur toilet check, bina zaroorat tod-phod ke.", path: "/blog/choose-flat-mohali-zirakpur-vastu", type: "article", image: "https://www.ecovastuspaces.com/images/choose-flat-mohali-zirakpur-vastu.webp", imageAlt: "Premium builder flat living room in Mohali with two flat maps and a brass compass on the centre table — illustrative design concept", imageWidth: 1280, imageHeight: 720 });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["choose-flat-mohali-zirakpur-vastu"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogChooseFlatMohaliZirakpurVastuHtml }} />
    </>
  );
}
