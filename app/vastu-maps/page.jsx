import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Sample Concept Plans | EcoVastu Spaces",
  description:
    "Vastu concept house plans by EcoVastu Spaces — see plot size, facing and room placement (kitchen, bedroom, toilet, stairs) with full directions. Concept plans only; get your own plot checked by Rajiv Garg, Principal Consultant, 30+ years.",
  path: "/vastu-maps",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.ecovastuspaces.com/vastu-maps#webpage",
      url: "https://www.ecovastuspaces.com/vastu-maps",
      name: "Sample Concept Plans",
      description:
        "Concept house plans with plot size, facing, full directions and room labels, by EcoVastu Spaces.",
      isPartOf: { "@id": "https://www.ecovastuspaces.com/#website" },
      about: { "@id": "https://www.ecovastuspaces.com/#business" },
      publisher: { "@id": "https://www.ecovastuspaces.com/#business" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.ecovastuspaces.com/" },
        { "@type": "ListItem", position: 2, name: "Sample Concept Plans", item: "https://www.ecovastuspaces.com/vastu-maps" },
      ],
    },
  ],
};

const S = {
  page: { background: "linear-gradient(180deg,#ffffff 0%,#fdfbf6 100%)", color: "#1d2b24", padding: "56px 20px 72px" },
  wrap: { maxWidth: 980, margin: "0 auto" },
  eyebrow: { color: "#b08a3c", letterSpacing: 3, fontSize: 13, fontWeight: 700, textTransform: "uppercase", textAlign: "center" },
  h1: { textAlign: "center", color: "#123c2d", fontSize: "clamp(32px,6vw,52px)", margin: "10px 0 8px", lineHeight: 1.1 },
  rule: { width: 72, height: 3, background: "#c9a45c", margin: "14px auto 20px", borderRadius: 2 },
  intro: { textAlign: "center", maxWidth: 680, margin: "0 auto 40px", fontSize: 17, lineHeight: 1.65, color: "#43534a" },
  card: { background: "#fff", border: "1px solid #e7dfca", borderRadius: 20, padding: "28px 22px 30px", boxShadow: "0 24px 50px rgba(18,60,45,.12)" },
  cardTitle: { textAlign: "center", color: "#123c2d", fontSize: "clamp(24px,4.5vw,34px)", margin: "0 0 6px" },
  facing: { textAlign: "center", color: "#b3261e", fontWeight: 800, fontSize: 18, margin: "0 0 8px" },
  dirs: { textAlign: "center", color: "#43534a", fontSize: 15, lineHeight: 1.6, margin: "0 auto 26px", maxWidth: 640 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 26 },
  fig: { margin: 0, textAlign: "center" },
  img: { width: "100%", maxWidth: 420, height: "auto", borderRadius: 12, border: "1px solid #eee5cf", boxShadow: "0 14px 34px rgba(18,60,45,.16)", background: "#fff" },
  cap: { fontWeight: 700, color: "#123c2d", margin: "14px 0 10px", fontSize: 17 },
  pdf: { display: "inline-block", padding: "10px 20px", borderRadius: 999, border: "1.5px solid #123c2d", color: "#123c2d", fontWeight: 700, textDecoration: "none", fontSize: 15 },
  note: { textAlign: "center", margin: "34px auto 0", maxWidth: 640, lineHeight: 1.65, color: "#43534a", fontSize: 16 },
  cta: { display: "block", width: "fit-content", margin: "20px auto 0", padding: "14px 30px", borderRadius: 999, background: "#123c2d", color: "#f5ecd7", fontWeight: 800, textDecoration: "none", fontSize: 17, boxShadow: "0 12px 28px rgba(18,60,45,.28)" },
};

function PlanFigure({ titleEn, titleHi, src, src600, pdf, alt, width, height }) {
  return (
    <figure style={S.fig}>
      <img
        src={src}
        srcSet={`${src600} 600w, ${src} 1000w`}
        sizes="(max-width: 640px) 92vw, 420px"
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={S.img}
      />
      <figcaption style={S.cap} data-en={titleEn} data-hi={titleHi}>{titleEn}</figcaption>
      <a href={pdf} download style={S.pdf} data-en="Download PDF" data-hi="PDF download karein">Download PDF</a>
    </figure>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main style={S.page}>
        <div style={S.wrap}>
          <p style={S.eyebrow} data-en="EcoVastu Spaces" data-hi="EcoVastu Spaces">EcoVastu Spaces</p>
          <h1 style={S.h1} data-en="Sample Concept Plans" data-hi="Sample Map Dekhein">Sample Concept Plans</h1>
          <div style={S.rule} />
          <p
            style={S.intro}
            data-en="Concept house plans to give you an idea — plot size, facing and where the kitchen, bedroom, toilet and stairs sit, with full directions marked. New plans will keep being added here."
            data-hi="Idea ke liye concept house plans — plot ka size, facing aur kitchen, bedroom, toilet, stairs kahan rakhi hain, poori direction ke saath. Naye maps yahan judte rahenge."
          >
            Concept house plans to give you an idea — plot size, facing and where the kitchen, bedroom, toilet and stairs sit, with full directions marked. New plans will keep being added here.
          </p>

          <section style={S.card} aria-label="20 by 62 North facing concept plan">
            <h2 style={S.cardTitle} data-en="20' x 62' Concept Plan" data-hi="20' x 62' Concept Plan">20&apos; x 62&apos; Concept Plan</h2>
            <p style={S.facing} data-en="North Facing" data-hi="North Facing (uttar direction)">North Facing</p>
            <p
              style={S.dirs}
              data-en="Directions: N — North (main road side), S — South, E — East, W — West, with NE, NW, SE and SW corners marked on both maps."
              data-hi="Direction: N — North (main road ki side), S — South, E — East, W — West, aur NE, NW, SE, SW corner dono maps par mark hain."
            >
              Directions: N — North (main road side), S — South, E — East, W — West, with NE, NW, SE and SW corners marked on both maps.
            </p>
            <div style={S.grid}>
              <PlanFigure
                titleEn="Ground Floor"
                titleHi="Ground Floor"
                src="/images/map-20x62-ground-v15.webp"
                src600="/images/map-20x62-ground-v15-600.webp"
                pdf="/maps/map-20x62-ground-v15.pdf"
                alt="20 by 62 north facing ground floor Vastu concept plan with full directions N S E W NE NW SE SW, stairs and lift marked"
                width={1000}
                height={2686}
              />
              <PlanFigure
                titleEn="First Floor"
                titleHi="First Floor"
                src="/images/map-20x62-first-v15.webp"
                src600="/images/map-20x62-first-v15-600.webp"
                pdf="/maps/map-20x62-first-v15.pdf"
                alt="20 by 62 north facing first floor Vastu concept plan with bedroom kitchen toilet living dining stairs labels and full directions"
                width={1000}
                height={2686}
              />
            </div>
            <p
              style={S.note}
              data-en="Note: This concept plan is only for an idea, not for working. If you would like a perfect plan for your own plot, our professional service is available — you are welcome to take it."
              data-hi="Note: Ye concept plan sirf idea ke liye hai, working ke liye nahi. Apne plot ke liye perfect plan chahiye to hamari professional service available hai — aap chahein to le sakte hain."
            >
              Note: This concept plan is only for an idea, not for working. If you would like a perfect plan for your own plot, our professional service is available — you are welcome to take it.
            </p>
            <a
              href="https://wa.me/917710788800?text=Namaste%2C%20mujhe%20apne%20plot%20ke%20liye%20Vastu%20map%20chahiye"
              target="_blank"
              rel="noopener noreferrer"
              style={S.cta}
              data-en="WhatsApp: +91 77107 88800"
              data-hi="WhatsApp karein: +91 77107 88800"
            >
              WhatsApp: +91 77107 88800
            </a>
          </section>
        </div>
      </main>
    </>
  );
}
