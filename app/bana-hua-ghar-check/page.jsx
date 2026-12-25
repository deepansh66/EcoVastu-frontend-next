import { banaHuaGharCheckHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Ready home Vastu Check \u2014 Bina Tod-Phod | EcoVastu Spaces",
  description: "Built home Vastu check by EcoVastu Spaces \u2014 kitchen, toilet, bedroom and main door checked first without demolition. Rajiv Garg, Principal Consultant, 30+ years of practice. WhatsApp +91 77107 88800.",
  path: "/bana-hua-ghar-check",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/bana-hua-ghar-check#webpage",
      "url": "https://www.ecovastuspaces.com/bana-hua-ghar-check",
      "name": "Ready home Vastu Check \u2014 Bina Tod-Phod | EcoVastu Spaces",
      "description": "Built home Vastu check by EcoVastu Spaces \u2014 kitchen, toilet, bedroom and main door checked first without demolition. Rajiv Garg, Principal Consultant, 30+ years of practice. WhatsApp +91 77107 88800.",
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
      "name": "Built Home Vastu Check",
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
          "name": "Built Home Vastu Check",
          "item": "https://www.ecovastuspaces.com/bana-hua-ghar-check"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "My kitchen is in the wrong direction. Must I break it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually not. Gas position, the direction you face while cooking, sink position and colours are tried first."
          }
        },
        {
          "@type": "Question",
          "name": "It is a flat or a rented home. Can anything change?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes \u2014 bed position, sleeping direction, pooja place, study table and colours can all change without touching walls."
          }
        },
        {
          "@type": "Question",
          "name": "What should I send to start?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Send the house plan photo on WhatsApp with the road side marked. We will tell you the next step."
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
      <div dangerouslySetInnerHTML={{ __html: banaHuaGharCheckHtml }} />
    </>
  );
}
