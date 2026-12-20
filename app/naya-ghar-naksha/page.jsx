import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Naya Ghar Vastu Map \u2014 Plot Ke Liye House Map | EcoVastu Spaces",
  description: "Vastu house map for a new home by EcoVastu Spaces \u2014 plot size, facing, kitchen, bedroom, toilet and stairs placed by direction before construction. Rajiv Garg, Principal Consultant, 30+ years.",
  path: "/naya-ghar-naksha",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/naya-ghar-naksha#webpage",
      "url": "https://www.ecovastuspaces.com/naya-ghar-naksha",
      "name": "Naya Ghar Vastu Map \u2014 Plot Ke Liye House Map | EcoVastu Spaces",
      "description": "Vastu house map for a new home by EcoVastu Spaces \u2014 plot size, facing, kitchen, bedroom, toilet and stairs placed by direction before construction. Rajiv Garg, Principal Consultant, 30+ years.",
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
      "name": "New Home Vastu Map",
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
          "name": "New Home Vastu Map",
          "item": "https://www.ecovastuspaces.com/naya-ghar-naksha"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "My plot is uneven or cut. Can a house be built?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, with more thought in the plan. The main part is kept in a regular shape and the cut part is left for courtyard, parking or plants."
          }
        },
        {
          "@type": "Question",
          "name": "Is a south-facing plot wrong?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not by itself. What matters is where the main door sits and where rooms are placed inside."
          }
        },
        {
          "@type": "Question",
          "name": "When should I get the map checked?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Before the final map is frozen and before construction starts \u2014 changes on paper cost nothing."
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
          <h1 style={S.h1} data-en="New Home Vastu Map" data-hi="Naya Ghar — Vastu Map">New Home Vastu Map</h1>
          <div style={S.rule} />
          <div style={{margin:"6px auto 34px",maxWidth:760,borderRadius:22,overflow:"hidden",border:"1px solid #c8a96f",boxShadow:"0 30px 56px -24px rgba(90,64,20,.6), inset 0 0 0 4px #fffdf6"}}><img src="/images/house-maps-premium-v2.webp" alt="Illustrative house plan and brass compass on a desk — design concept" loading="eager" style={{display:"block",width:"100%",height:"clamp(210px,42vw,360px)",objectFit:"cover"}} /></div>
          <p style={S.intro} data-en="Short answer: the right time for Vastu is before construction starts. With the plot size and facing, the main door, kitchen, master bedroom, toilets and stairs are placed correctly in the map itself — so nothing needs fixing later." data-hi="Clear answer: Vastu ka correct time construction start hone se pehle hai. Plot ka size aur facing milte hi main door, kitchen, master bedroom, toilet aur stairs maps mein hi correct place par aa jaati hain — baad mein theek karne ki need nahi padti.">Short answer: the right time for Vastu is before construction starts. With the plot size and facing, the main door, kitchen, master bedroom, toilets and stairs are placed correctly in the map itself — so nothing needs fixing later.</p>
          <div style={S.grid}>
          <div style={S.card}><h3 style={S.h3} data-en="Send plot size and facing" data-hi="Plot ka size aur facing bhejein">Send plot size and facing</h3><p style={S.p} data-en="For example 30 x 50, road on the north side. A plot photo or registry sketch helps." data-hi="Jaise 30 x 50, road north ki side. Plot ki photo ya sketch madad karta hai.">For example 30 x 50, road on the north side. A plot photo or registry sketch helps.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="Rooms are placed by direction" data-hi="Rooms direction ke according rakhe jaate hain">Rooms are placed by direction</h3><p style={S.p} data-en="Kitchen, master bedroom, pooja, toilets, stairs and open space — balanced with your family's needs." data-hi="Kitchen, master bedroom, pooja, toilet, stairs aur open place — aapke family ki need ke saath mila kar.">Kitchen, master bedroom, pooja, toilets, stairs and open space — balanced with your family's needs.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="See concept maps first" data-hi="Pehle concept maps dekhein">See concept maps first</h3><p style={S.p} data-en="Our Sample Concept Plans page shows concept plans with full directions, so you can see how a plan is thought through." data-hi="Hamare Sample Map Dekhein page par poori direction ke saath concept plans hain, taaki aap dekhein map kaise socha jaata hai.">Our Sample Concept Plans page shows concept plans with full directions, so you can see how a plan is thought through.</p></div>
          </div>
          <h2 style={S.h2} data-en="Common questions" data-hi="Common question">Common questions</h2>
          <div style={S.grid}>
          <div style={S.card}><h3 style={S.h3} data-en="My plot is uneven or cut. Can a house be built?" data-hi="Mera plot tedha ya cut hai. Ghar ban sakta hai kya?">My plot is uneven or cut. Can a house be built?</h3><p style={S.p} data-en="Yes, with more thought in the plan. The main part is kept in a regular shape and the cut part is left for courtyard, parking or plants." data-hi="Haan, maps mein zyada idea ke saath. Mukhya part seedhe aakaar mein rakha jaata hai aur cut part aangan, parking ya plants ke liye chhoda jaata hai.">Yes, with more thought in the plan. The main part is kept in a regular shape and the cut part is left for courtyard, parking or plants.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="Is a south-facing plot wrong?" data-hi="Dakshin-mukhi plot wrong hai kya?">Is a south-facing plot wrong?</h3><p style={S.p} data-en="Not by itself. What matters is where the main door sits and where rooms are placed inside." data-hi="Apne aap mein nahi. Actual point hai main door kahan hai aur andar rooms kahan rakhe gaye hain.">Not by itself. What matters is where the main door sits and where rooms are placed inside.</p></div>
          <div style={S.card}><h3 style={S.h3} data-en="When should I get the map checked?" data-hi="Map kab check karna chahiye?">When should I get the map checked?</h3><p style={S.p} data-en="Before the final map is frozen and before construction starts — changes on paper cost nothing." data-hi="Final map final hone se pehle aur construction start hone se pehle — drawing stage par change ka koi cost nahi.">Before the final map is frozen and before construction starts — changes on paper cost nothing.</p></div>
          </div>
          <a href="https://wa.me/917710788800?text=Namaste%2C%20main%20naya%20ghar%20banana%20chahta%20hoon.%20Mujhe%20apne%20plot%20ke%20liye%20Vastu%20naksha%20banwana%20hai." style={S.cta} data-en="Ask on WhatsApp" data-hi="WhatsApp par poochhein">Ask on WhatsApp</a>
          <p style={S.note} data-en="Rajiv Garg, Principal Consultant, 30+ years. On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad." data-hi="Rajiv Garg, Principal Consultant, 30+ years. Punjab, Haryana, Himachal Pradesh aur Tricity mein site par; online Bharat aur videsh mein kahin bhi.">Rajiv Garg, Principal Consultant, 30+ years. On-site across Punjab, Haryana, Himachal Pradesh and Tricity; online anywhere in India and abroad.</p>
          <p style={S.note}><a href="/vastu-maps" style={S.link} data-en="Vastu concept maps" data-hi="Vastu concept maps">Vastu concept maps</a> &middot; <a href="/compass" style={S.link} data-en="Online compass" data-hi="Online compass">Online compass</a> &middot; <a href="/faq" style={S.link} data-en="Common questions" data-hi="Common question">Common questions</a></p>
        </div>
      </main>
    </>
  );
}
