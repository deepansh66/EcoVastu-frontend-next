import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shop Aur Factory Vastu \u2014 Business Ke Liye Guidance | EcoVastu Spaces",
  description: "Vastu guidance for shops, offices and factories by EcoVastu Spaces \u2014 entrance, cash counter, sitting direction, store and machinery placement. Rajiv Garg, Principal Consultant, 30+ years.",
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
      "description": "Vastu guidance for shops, offices and factories by EcoVastu Spaces \u2014 entrance, cash counter, sitting direction, store and machinery placement. Rajiv Garg, Principal Consultant, 30+ years.",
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
        "Tricity"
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
            "text": "On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad."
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
      <main style={S.page}>
        <div style={S.wrap}>
          <p style={S.eyebrow}>EcoVastu Spaces</p>
          <h1 style={S.h1} data-en="Shop and Factory Vastu" data-hi="Showroom, Commercial Space Aur Factory — Vastu Guidance">Shop and Factory Vastu</h1>
          <div style={S.rule} />
          <div style={{margin:"6px auto 34px",maxWidth:760,borderRadius:22,overflow:"hidden",border:"1px solid #c8a96f",boxShadow:"0 30px 56px -24px rgba(90,64,20,.6), inset 0 0 0 4px #fffdf6"}}><img src="/images/commercial-premium-v3.webp" alt="Illustrative premium commercial showroom interior design concept in golden light" loading="eager" style={{display:"block",width:"100%",height:"clamp(210px,42vw,360px)",objectFit:"cover"}} /></div>
          <p style={S.intro} data-en="Short answer: for a shop or factory, the entrance, cash counter, owner's sitting direction, store and heavy machinery placement matter most. Most corrections start with layout and placement, not demolition." data-hi="Clear answer: Showroom / Commercial Space ya factory ke liye entrance, cash counter, owner ke sitting ki direction, store aur heavy machine ki place sabse zyada mayne rakhti hai. Zyadatar improvement layout aur place change karne se start hote hain, tod-phod se nahi.">Short answer: for a shop or factory, the entrance, cash counter, owner's sitting direction, store and heavy machinery placement matter most. Most corrections start with layout and placement, not demolition.</p>
          <div style={S.grid}>
          <div style={S.card}><h3 style={S.h3} data-en="Send shop or factory plan" data-hi="Showroom / Commercial Space ya factory ka map bhejein">Send shop or factory plan</h3><p style={S.p} data-en="A plan photo with the road side and main entrance marked is enough to start." data-hi="Road wali side aur main entrance mark karke maps ki photo start ke liye enough hai.">A plan photo with the road side and main entrance marked is enough to start.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="Entrance and counter are checked" data-hi="Entrance aur counter check hota hai">Entrance and counter are checked</h3><p style={S.p} data-en="Customer entry, cash counter position, sitting direction and where stock is kept." data-hi="Customer ka aana, cash counter ki place, sitting ki direction aur stock kahan rakha hai.">Customer entry, cash counter position, sitting direction and where stock is kept.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="Practical layout changes first" data-hi="Pehle easy layout change">Practical layout changes first</h3><p style={S.p} data-en="Counter, seating, store and display placement are adjusted before any structural change is suggested." data-hi="Counter, sitting ki place, store aur display ki place pehle badli jaati hai, koi bada change baad mein socha jaata hai.">Counter, seating, store and display placement are adjusted before any structural change is suggested.</p></div>
          </div>
          <h2 style={S.h2} data-en="Common questions" data-hi="Common question">Common questions</h2>
          <div style={S.grid}>
          <div style={S.card}><h3 style={S.h3} data-en="Where should the cash counter be?" data-hi="Cash counter kahan hona chahiye?">Where should the cash counter be?</h3><p style={S.p} data-en="It depends on the entrance and the shape of the shop. The counter, sitting direction and entrance are seen together before advising." data-hi="Ye entrance aur shop ke aakaar par nirbhar hai. Counter, sitting ki direction aur entrance teeno saath dekh kar guidance di jaati hai.">It depends on the entrance and the shape of the shop. The counter, sitting direction and entrance are seen together before advising.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="We cannot shift machinery. Is a check still useful?" data-hi="Machine nahi hila sakte. Check ka fayda hai kya?">We cannot shift machinery. Is a check still useful?</h3><p style={S.p} data-en="Yes. Entrance use, office sitting, store side and movement paths can often improve without moving heavy machinery." data-hi="Haan. Entrance ka use, office mein sitting, store ki side aur aane-jaane ke way aksar bina heavy machine hilaye behtar ho sakte hain.">Yes. Entrance use, office sitting, store side and movement paths can often improve without moving heavy machinery.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="Do you visit outside Barnala?" data-hi="Kya aap Barnala se bahar aate hain?">Do you visit outside Barnala?</h3><p style={S.p} data-en="On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad." data-hi="Punjab, Haryana, Himachal Pradesh aur Tricity mein site par; online Bharat aur videsh mein kahin bhi.">On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad.</p></div>
          </div>
          <a href="https://wa.me/917710788800?text=Namaste%2C%20meri%20dukaan/factory%20hai.%20Mujhe%20karobaar%20ke%20liye%20Vastu%20salaah%20chahiye." style={S.cta} data-en="Ask on WhatsApp" data-hi="WhatsApp par poochhein">Ask on WhatsApp</a>
          <p style={S.note} data-en="Rajiv Garg, Principal Consultant, 30+ years. On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad." data-hi="Rajiv Garg, Principal Consultant, 30+ years. Punjab, Haryana, Himachal Pradesh aur Tricity mein site par; online Bharat aur videsh mein kahin bhi.">Rajiv Garg, Principal Consultant, 30+ years. On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad.</p>
          <p style={S.note}><a href="/services/consultation" style={S.link} data-en="Vastu consultation" data-hi="Vastu consultation">Vastu consultation</a> &middot; <a href="/stories" style={S.link} data-en="Client stories" data-hi="Client stories">Client stories</a> &middot; <a href="/faq" style={S.link} data-en="Common questions" data-hi="Common question">Common questions</a></p>
        </div>
      </main>
    </>
  );
}
