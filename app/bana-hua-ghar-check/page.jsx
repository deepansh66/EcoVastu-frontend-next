import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Ready home Vastu Check \u2014 Bina Tod-Phod | EcoVastu Spaces",
  description: "Built home Vastu check by EcoVastu Spaces \u2014 kitchen, toilet, bedroom and main door checked first without demolition. Rajiv Garg, Principal Consultant, 30+ years. WhatsApp +91 77107 88800.",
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
      "description": "Built home Vastu check by EcoVastu Spaces \u2014 kitchen, toilet, bedroom and main door checked first without demolition. Rajiv Garg, Principal Consultant, 30+ years. WhatsApp +91 77107 88800.",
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
      <main style={S.page}>
        <div style={S.wrap}>
          <p style={S.eyebrow}>EcoVastu Spaces</p>
          <h1 style={S.h1} data-en="Built Home Vastu Check" data-hi="Ready home — Vastu Check">Built Home Vastu Check</h1>
          <div style={S.rule} />
          <div style={{margin:"6px auto 34px",maxWidth:760,borderRadius:22,overflow:"hidden",border:"1px solid #c8a96f",boxShadow:"0 30px 56px -24px rgba(90,64,20,.6), inset 0 0 0 4px #fffdf6"}}><img src="/images/interiors.webp" alt="Illustrative premium home interior design concept in warm light" loading="eager" style={{display:"block",width:"100%",height:"clamp(210px,42vw,360px)",objectFit:"cover"}} /></div>
          <p style={S.intro} data-en="Short answer: most built homes can be improved first without breaking anything. We check the main door, kitchen, toilets, bedrooms and the centre of the house, then suggest only what can actually be changed in your home." data-hi="Clear answer: zyadatar ready homes mein pehle bina tode hi improvement ho sakta hai. Hum main door, kitchen, toilet, bedroom aur ghar ke beech ka part dekhte hain, phir wahi guidance dete hain jo aapke ghar mein sach mein ho sakti hai.">Short answer: most built homes can be improved first without breaking anything. We check the main door, kitchen, toilets, bedrooms and the centre of the house, then suggest only what can actually be changed in your home.</p>
          <div style={S.grid}>
          <div style={S.card}><h3 style={S.h3} data-en="Send your plan on WhatsApp" data-hi="Apna map WhatsApp par bhejein">Send your plan on WhatsApp</h3><p style={S.p} data-en="A photo of the house plan, or a simple sketch with directions, is enough to start." data-hi="Ghar ke maps ki photo, ya direction ke saath saada sketch, start ke liye enough hai.">A photo of the house plan, or a simple sketch with directions, is enough to start.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="Direction and rooms are checked" data-hi="Direction aur rooms check hote hain">Direction and rooms are checked</h3><p style={S.p} data-en="Main door position, kitchen and toilet direction, sleeping direction and heavy items — checked in order of importance." data-hi="Main door ki place, kitchen-toilet ki direction, sleeping ki direction aur heavy items — ahmiyat ke according check hota hai.">Main door position, kitchen and toilet direction, sleeping direction and heavy items — checked in order of importance.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="Practical changes first" data-hi="Pehle easy change">Practical changes first</h3><p style={S.p} data-en="Bed and gas position, pooja place, colours and storage side — demolition is the last option, not the first." data-hi="Bed aur gas ki place, pooja ki place, colour aur items kis side rakha hai — tod-phod last way hai, pehla nahi.">Bed and gas position, pooja place, colours and storage side — demolition is the last option, not the first.</p></div>
          </div>
          <h2 style={S.h2} data-en="Common questions" data-hi="Common question">Common questions</h2>
          <div style={S.grid}>
          <div style={S.card}><h3 style={S.h3} data-en="My kitchen is in the wrong direction. Must I break it?" data-hi="Meri kitchen wrong direction mein hai. Kya todna padega?">My kitchen is in the wrong direction. Must I break it?</h3><p style={S.p} data-en="Usually not. Gas position, the direction you face while cooking, sink position and colours are tried first." data-hi="Usually nahi. Pehle gas ki place, khana banate time face ki direction, sink ki place aur colour badle jaate hain.">Usually not. Gas position, the direction you face while cooking, sink position and colours are tried first.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="It is a flat or a rented home. Can anything change?" data-hi="Flat hai ya rent ka ghar hai. Kuch change ho sakta hai kya?">It is a flat or a rented home. Can anything change?</h3><p style={S.p} data-en="Yes — bed position, sleeping direction, pooja place, study table and colours can all change without touching walls." data-hi="Haan — bed ki place, sleeping ki direction, pooja ki place, padhne ki table aur colour, sab bina wall chhuye change ho sakte hain.">Yes — bed position, sleeping direction, pooja place, study table and colours can all change without touching walls.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="What should I send to start?" data-hi="Start ke liye kya bhejun?">What should I send to start?</h3><p style={S.p} data-en="Send the house plan photo on WhatsApp with the road side marked. We will tell you the next step." data-hi="WhatsApp par ghar ke maps ki photo bhejein, road wali side mark karke. Hum agla kadam bata denge.">Send the house plan photo on WhatsApp with the road side marked. We will tell you the next step.</p></div>
          </div>
          <a href="https://wa.me/917710788800?text=Namaste%2C%20mera%20bana%20hua%20ghar%20hai.%20Mujhe%20bina%20tod-phod%20ke%20Vastu%20check%20karwana%20hai." style={S.cta} data-en="Ask on WhatsApp" data-hi="WhatsApp par poochhein">Ask on WhatsApp</a>
          <p style={S.note} data-en="Rajiv Garg, Principal Consultant, 30+ years. On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad." data-hi="Rajiv Garg, Principal Consultant, 30+ years. Punjab, Haryana, Himachal Pradesh aur Tricity mein site par; online Bharat aur videsh mein kahin bhi.">Rajiv Garg, Principal Consultant, 30+ years. On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad.</p>
          <p style={S.note}><a href="/stories" style={S.link} data-en="Client stories" data-hi="Client stories">Client stories</a> &middot; <a href="/faq" style={S.link} data-en="Common questions" data-hi="Common question">Common questions</a> &middot; <a href="/compass" style={S.link} data-en="Online compass" data-hi="Online compass">Online compass</a></p>
        </div>
      </main>
    </>
  );
}
