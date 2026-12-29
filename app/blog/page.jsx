import { blogHtml } from "@/lib/previewHtml";
import { pageMeta, blogListJsonLd } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Knowledge Hub (Blog) | EcoVastu Spaces", description: "Vastu blogs by Rajiv Garg: west-facing property planning, Chandigarh/Tricity ready homes, kitchen checks, flat buyers, mandir direction and south-facing homes.", path: "/blog" });

const updatedBlogHtml = blogHtml
  .replaceAll("7 blogs", "8 blogs").replaceAll("7 blog", "8 blog")
  .replace(/(Blog |class="bt-n">)([1-7])/g, (_, prefix, number) => prefix + (Number(number) + 1))
  .replace('<a aria-label="Blog 2:', "<a aria-label=\"Blog 1: Found a West-Facing Home You Like? What Should You Check for Vastu?\" class=\"blog-tab\" href=\"/blog/west-facing-property\"><span class=\"bt-n\">1</span><span class=\"bt-body\"><span class=\"bt-t\" data-en=\"Found a West-Facing Home You Like? What Should You Check for Vastu?\" data-hi=\"West-Facing Ghar Pasand Aa Gaya Hai? Vastu Ke Hisab Se Kya Check Karein?\">Found a West-Facing Home You Like? What Should You Check for Vastu?</span><span class=\"bt-d\" data-en=\"Five property stages, entrance position and a free booking checklist\" data-hi=\"Property ki paanch stages, entrance ki position aur free booking checklist\">Five property stages, entrance position and a free booking checklist</span></span><svg aria-hidden=\"true\" class=\"bt-go\" fill=\"none\" height=\"16\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2.2\" viewBox=\"0 0 24 24\" width=\"16\"><path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path></svg></a>\n" + '<a aria-label="Blog 2:');
const updatedBlogList = { ...blogListJsonLd, "@graph": blogListJsonLd["@graph"].map(item => item["@type"] === "Blog" ? {...item, blogPost:[ {"@type": "BlogPosting", "author": {"@id": "https://www.ecovastuspaces.com/#rajiv-garg"}, "datePublished": "2026-12-29", "headline": "Found a West-Facing Home You Like? What Should You Check for Vastu?", "url": "https://www.ecovastuspaces.com/blog/west-facing-property"}, ...item.blogPost]} : item) };
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(updatedBlogList) }} />
      <div dangerouslySetInnerHTML={{ __html: updatedBlogHtml }} />
    </>
  );
}
