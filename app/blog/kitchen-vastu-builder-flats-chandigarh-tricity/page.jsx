import { blogKitchenVastuBuilderFlatsChandigarhTricityHtml } from "@/lib/previewHtml";
import { pageMeta, blogJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Kitchen Direction Vastu for Tricity Flats | EcoVastu", description: "Chandigarh & Tricity builder flat mein kitchen ki correct direction, gas stove aur sink ki place — bina zaroorat tod-phod ke practical Vastu advice.", path: "/blog/kitchen-vastu-builder-flats-chandigarh-tricity", type: "article", image: "https://www.ecovastuspaces.com/images/kitchen-vastu-builder-flat-tricity.webp", imageAlt: "Premium kitchen in the South-East direction of a builder flat in Chandigarh", imageWidth: 1280, imageHeight: 720 });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd["kitchen-vastu-builder-flats-chandigarh-tricity"]) }} />
      <div dangerouslySetInnerHTML={{ __html: blogKitchenVastuBuilderFlatsChandigarhTricityHtml }} />
    </>
  );
}
