import { dukaanFactoryVastuHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shop Aur Factory Vastu \u2014 Business Ke Liye Guidance | EcoVastu Spaces",
  description: "Vastu guidance for shops, offices and factories by EcoVastu Spaces \u2014 entrance, cash counter, sitting direction, store and machinery placement. Rajiv Garg, Principal Consultant, 30+ years of practice.",
  path: "/dukaan-factory-vastu",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/dukaan-factory-vastu#webpage",
      "url": "https://www.ecovastuspaces.com/dukaan-factory-vastu",
      "name": "Shop Aur Factory Vastu \u2014 Business Ke Liye Guidance | EcoVastu Spaces",
      "description": "Vastu guidance for shops, offices and factories by EcoVastu Spaces \u2014 entrance, cash counter, sitting direction, store and machinery placement. Rajiv Garg, Principal Consultant, 30+ years of practice.",
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "publisher": {
        "@id": "https://www.ecovastuspaces.com/#business"
      }
    },
    {
      "@type": "Service",
      "name": "Shop and Factory Vastu",
      "provider": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "areaServed": [
        "Punjab",
        "Haryana",
        "Himachal Pradesh",
        "Tricity",
        "Delhi NCR"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.ecovastuspaces.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Shop and Factory Vastu",
          "item": "https://www.ecovastuspaces.com/dukaan-factory-vastu"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where should the cash counter be?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the entrance and the shape of the shop. The counter, sitting direction and entrance are seen together before advising."
          }
        },
        {
          "@type": "Question",
          "name": "We cannot shift machinery. Is a check still useful?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Entrance use, office sitting, store side and movement paths can often improve without moving heavy machinery."
          }
        },
        {
          "@type": "Question",
          "name": "Do you visit outside Barnala?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On-site across Tricity, Punjab, Haryana and Himachal Pradesh; online anywhere in India and abroad."
          }
        }
      ]
    }
  ]
};

const S = {
  page: { background: "linear-gradient(180deg,#fffdf6 0%,#f3ead2 46%,#faf8f3 100%)", color: "#1d2b24", padding: "64px 20px 84px" },
  wrap: { maxWidth: 860, margin: "0 auto" },
  eyebrow: { color: "#b08a3c", letterSpacing: 3, fontSize: 13, fontWeight: 700, textTransform: "uppercase", textAlign: "center" },
  h1: { fontFamily: "Georgia, 'Playfair Display', serif", fontWeight: 500, textAlign: "center", color: "#123c2d", fontSize: "clamp(30px,6vw,48px)", margin: "10px 0 8px", lineHeight: 1.15 },
  rule: { width: 72, height: 3, background: "#c8a96f", margin: "14px auto 20px", borderRadius: 2 },
  intro: { textAlign: "center", maxWidth: 680, margin: "0 auto 36px", fontSize: 17, lineHeight: 1.65, color: "#43534a" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 18, marginBottom: 36 },
  card: { background: "linear-gradient(150deg,#fffdf6,#f7ecd2)", border: "1px solid #c8a96f", borderRadius: 20, padding: "26px 24px", boxShadow: "0 24px 44px -20px rgba(90,64,20,.5), inset 0 0 0 4px #fffdf6, inset 0 0 0 5px #e3cf9f" },
  h2: { fontFamily: "Georgia, 'Playfair Display', serif", fontWeight: 500, textAlign: "center", color: "#123c2d", fontSize: "clamp(24px,4.5vw,32px)", margin: "0 0 20px" },
  h3: { fontFamily: "Georgia, serif", color: "#123c2d", margin: "0 0 8px", fontSize: 18, lineHeight: 1.35 },
  p: { margin: 0, lineHeight: 1.65, color: "#43534a", fontSize: 16 },
  cta: { display: "block", width: "fit-content", margin: "8px auto 0", padding: "14px 30px", borderRadius: 999, background: "radial-gradient(circle at 50% 0%,#2a6b4e,#123c2d)", border: "1px solid #c8a96f", color: "#f5ecd7", fontWeight: 800, textDecoration: "none", fontSize: 17, boxShadow: "0 12px 28px rgba(18,60,45,.28)" },
  note: { textAlign: "center", margin: "26px auto 0", maxWidth: 640, lineHeight: 1.65, color: "#43534a", fontSize: 16 },
  link: { color: "#123c2d", fontWeight: 700 },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: dukaanFactoryVastuHtml }} />
    </>
  );
}
