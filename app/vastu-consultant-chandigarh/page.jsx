import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Consultant in Chandigarh | EcoVastu Spaces — Rajiv Garg", description: "Vastu consultation for a flat, house or plot in Chandigarh — EcoVastu Spaces: Rajiv Garg, Principal Consultant, 30+ years of site experience, exact direction measurement and practical solutions without unnecessary demolition. WhatsApp +91 77107 88800.", path: "/vastu-consultant-chandigarh", image: "https://www.ecovastuspaces.com/images/vastu-consultant-chandigarh-sector-kothi-v2.webp", imageAlt: "Premium sector house in Chandigarh checked for Vastu direction", imageWidth: 900, imageHeight: 600 });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://www.ecovastuspaces.com/#business",
      "name": "EcoVastu Spaces",
      "url": "https://www.ecovastuspaces.com/",
      "telephone": "+91-77107-88800",
      "image": "https://www.ecovastuspaces.com/images/vastu-consultant-chandigarh-sector-kothi-v2.webp",
      "areaServed": [
        {
          "@type": "City",
          "name": "Chandigarh"
        },
        {
          "@type": "Place",
          "name": "Tricity"
        }
      ],
      "founder": {
        "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
      },
      "sameAs": [
        "https://www.instagram.com/ecovastuspaces",
        "https://www.youtube.com/@DailyVastuTips"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://www.ecovastuspaces.com/#rajiv-garg",
      "name": "Rajiv Garg",
      "jobTitle": "CEO & Principal Consultant",
      "worksFor": {
        "@id": "https://www.ecovastuspaces.com/#business"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-chandigarh#webpage",
      "url": "https://www.ecovastuspaces.com/vastu-consultant-chandigarh",
      "name": "Vastu Consultant in Chandigarh | EcoVastu Spaces — Rajiv Garg",
      "inLanguage": [
        "en-IN",
        "hi-IN"
      ],
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.ecovastuspaces.com/images/vastu-consultant-chandigarh-sector-kothi-v2.webp",
        "caption": "Premium sector house in Chandigarh checked for Vastu direction"
      }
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
          "name": "Areas We Serve",
          "item": "https://www.ecovastuspaces.com/areas"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Vastu Consultant in Chandigarh",
          "item": "https://www.ecovastuspaces.com/vastu-consultant-chandigarh"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "inLanguage": "en-IN",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "I am buying a flat in Chandigarh. When should I get the Vastu check done?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Before booking, while you still have a choice of flat and tower side. Send the project map and the flat number options on WhatsApp; the direction of each option is measured and compared, so you book the better one."
          }
        },
        {
          "@type": "Question",
          "name": "My flat is already booked and the kitchen is not in the South-East. Is it a problem?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not always. North-West is the second accepted option, and inside the kitchen the stove place, sink side and facing while cooking matter a lot. Most such cases are handled with placement changes, without unnecessary tod-phod."
          }
        },
        {
          "@type": "Question",
          "name": "The brochure says north-facing. Can I trust that?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Treat it as a rough idea only. Chandigarh's sector grid is angled to true north, so the actual facing is often a few degrees off. The real direction should be measured on site with a compass before a final decision."
          }
        },
        {
          "@type": "Question",
          "name": "Do you visit Chandigarh, or is it online only?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both. Chandigarh and Tricity visits are by appointment. If a visit is not possible, send your map, city and flat details on WhatsApp and the same 16-direction reading and written report are done online."
          }
        },
        {
          "@type": "Question",
          "name": "What are the consultation fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fees depend on the home — flat, house or plot — so they are shared clearly on WhatsApp first, along with the full process, before any work starts. That way neither side's time is wasted."
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "inLanguage": "hi-IN",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Main Chandigarh mein flat le raha hoon. Vastu check kab karwana chahiye?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Booking se pehle, jab flat aur tower side ki choice aapke haath mein hai. Project ka map aur flat number ke options WhatsApp par bhej dijiye; har option ki direction measure karke compare ki jati hai, taaki aap better wala book karein."
          }
        },
        {
          "@type": "Question",
          "name": "Mera flat book ho chuka hai aur kitchen South-East mein nahi hai. Kya ye problem hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hamesha nahi. North-West dusra accepted option hai, aur kitchen ke andar stove ki place, sink ki side aur khana banate waqt face kis side hai — ye bahut matter karta hai. Zyada tar aise case placement changes se handle ho jate hain, bina zaroorat tod-phod ke."
          }
        },
        {
          "@type": "Question",
          "name": "Brochure mein north-facing likha hai. Kya is par trust kar sakte hain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usey sirf ek rough idea samjhein. Chandigarh ka sector grid actual north se tedha hai, is liye actual facing aksar kuch degree idhar-udhar hoti hai. Final decision se pehle actual direction site par compass se measure honi chahiye."
          }
        },
        {
          "@type": "Question",
          "name": "Aap Chandigarh visit karte hain, ya sirf online hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dono. Chandigarh aur Tricity visit appointment se hoti hai. Agar visit possible na ho to apna map, city aur flat ki detail WhatsApp par bhej dijiye — wahi 16-direction reading aur written report online ho jati hai."
          }
        },
        {
          "@type": "Question",
          "name": "Consultation ki fees kitni hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fees ghar par depend karti hai — flat, kothi ya plot — is liye woh WhatsApp par pehle saaf bata di jati hai, poore process ke saath, kaam shuru hone se pehle. Isse dono side ka time waste nahi hota."
          }
        }
      ]
    }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-hero">
        <div className="wrap">
          <p className="kicker" data-en="EcoVastu Spaces · Chandigarh, Tricity" data-hi="EcoVastu Spaces · Chandigarh, Tricity">EcoVastu Spaces · Chandigarh, Tricity</p>
          <h1 data-en={"Vastu Consultant in Chandigarh"} data-hi={"Chandigarh mein Vastu Consultant"}>Vastu Consultant in Chandigarh</h1>
          <nav className="note-box" aria-label="Contents" style={{ background: "#1c1c1c", color: "#f5e3b3" }}>
            <p style={{ color: "#f5e3b3" }} data-en={"<b>In this page</b>"} data-hi={"<b>Is page mein kya-kya hai</b>"}><b>In this page</b></p>
            <ul>
            <li><a style={{ color: "#f5e3b3", textDecoration: "underline", fontWeight: 600 }} href="#direction" data-en={"1. The first Chandigarh check: measure the direction, do not trust the brochure"} data-hi={"1. Chandigarh ki pehli important baat: direction measure karein, brochure par trust na karein"}>1. The first Chandigarh check: measure the direction, do not trust the brochure</a></li>
            <li><a style={{ color: "#f5e3b3", textDecoration: "underline", fontWeight: 600 }} href="#kothi-flat" data-en={"2. Sector house or new builder flat — the check is different"} data-hi={"2. Sector kothi ho ya naya builder flat — check dono ka alag hota hai"}>2. Sector kothi or new builder flat — the check is different</a></li>
            <li><a style={{ color: "#f5e3b3", textDecoration: "underline", fontWeight: 600 }} href="#check" data-en={"3. What we check in a Chandigarh home"} data-hi={"3. Chandigarh ke ghar mein hum kya-kya check karte hain"}>3. What we check in a Chandigarh home</a></li>
            <li><a style={{ color: "#f5e3b3", textDecoration: "underline", fontWeight: 600 }} href="#todphod" data-en={"4. Practical solutions, without unnecessary demolition"} data-hi={"4. Practical solutions, bina zaroorat tod-phod ke"}>4. Practical solutions, without unnecessary tod-phod</a></li>
            <li><a style={{ color: "#f5e3b3", textDecoration: "underline", fontWeight: 600 }} href="#team" data-en={"5. Who does the work"} data-hi={"5. Kaam kaun karta hai"}>5. Who does the work</a></li>
            <li><a style={{ color: "#f5e3b3", textDecoration: "underline", fontWeight: 600 }} href="#faq" data-en={"6. FAQ"} data-hi={"6. FAQ"}>6. FAQ</a></li>
            </ul>
          </nav>
          <div className="note-box">
            <p data-en={"<b>SHORT ANSWER</b> For a flat, house or plot in Chandigarh, EcoVastu Spaces offers Vastu consultation by Rajiv Garg, CEO &amp; Principal Consultant, with 30+ years of site experience — exact direction measurement and practical solutions without unnecessary demolition. WhatsApp +91 77107 88800."} data-hi={"<b>SHORT ANSWER</b> Chandigarh mein flat, kothi ya plot ke liye EcoVastu Spaces Vastu consultation deta hai — Rajiv Garg ji, CEO &amp; Principal Consultant, 30+ years ke site experience ke saath. Exact direction measurement aur practical solutions, bina zaroorat tod-phod ke. WhatsApp +91 77107 88800."}><b>SHORT ANSWER</b> For a flat, house or plot in Chandigarh, EcoVastu Spaces offers Vastu consultation by Rajiv Garg, CEO &amp; Principal Consultant, with 30+ years of site experience — exact direction measurement and practical solutions without unnecessary demolition. WhatsApp +91 77107 88800.</p>
            <div className="ctas" style={{ marginTop: "16px" }}><a className="btn btn-wa" href="https://wa.me/917710788800?text=Ji%2C%20mera%20ghar%2Fflat%20Chandigarh%20mein%20hai.%20Main%20apna%20map%2C%20city%20aur%20flat%20ki%20detail%20bhej%20raha%20hoon.%20Consultation%20ki%20fees%20aur%20process%20bata%20dijiye." target="_blank" rel="noopener"><span data-en="Send your map to get consultation details" data-hi="Map bhej kar consultation ki detail lein">Send your map to get consultation details</span></a></div>
          </div>
          <figure style={{ margin: "22px 0" }}>
            <img src="/images/vastu-consultant-chandigarh-sector-kothi-v2.webp" alt="Premium sector house in Chandigarh checked for Vastu direction" data-alt-en="Premium sector house in Chandigarh checked for Vastu direction" data-alt-hi="Chandigarh ki premium sector kothi, Vastu direction check ke saath" width="1200" height="800" loading="eager" fetchPriority="high" decoding="async" style={{ width: "100%", height: "auto", borderRadius: "16px" }} />
            <figcaption style={{ fontSize: "9px", color: "#666666", opacity: 0.45, textAlign: "center", marginTop: "6px" }} data-en={"Concept Design"} data-hi={"Concept Design"}>Concept Design</figcaption>
          </figure>
        </div>
      </section>
      <section id="direction">
        <div className="wrap">
          <h2 data-en={"The first Chandigarh check: measure the direction, do not trust the brochure"} data-hi={"Chandigarh ki pehli important baat: direction measure karein, brochure par trust na karein"}>The first Chandigarh check: measure the direction, do not trust the brochure</h2>
          <p data-en={"Chandigarh is a planned sector city, and its sector grid sits at an angle to true north. That is why a flat sold as “north-facing” in a brochure or on a location map often actually leans north-west when measured on site. The entrance pad, kitchen corner and master bedroom all shift with that difference."} data-hi={"Chandigarh ek planned sector city hai, aur iska sector grid actual north se thoda tedha baitha hai. Isi liye jo flat brochure ya location map mein “north-facing” likha hota hai, woh site par measure karne par aksar north-west ki side jhuka nikalta hai. Entrance ka pad, kitchen ka corner aur master bedroom — sab is farak se shift ho jate hain."}>Chandigarh is a planned sector city, and its sector grid sits at an angle to true north. That is why a flat sold as “north-facing” in a brochure or on a location map often actually leans north-west when measured on site. The entrance pad, kitchen corner and master bedroom all shift with that difference.</p>
          <p data-en={"So the first step in Chandigarh is simple: measure the actual direction with a compass on site, degree by degree, and only then decide. Our <a href=\"/compass\">online compass</a> gives you a first idea at home; the final reading is taken with proper instruments during the consultation."} data-hi={"Isi liye Chandigarh mein pehla step simple hai: site par compass se actual direction degree-by-degree measure karein, phir decision lein. Hamara <a href=\"/compass\">online compass</a> ghar baithe pehla idea de deta hai; final reading consultation mein proper instruments se li jati hai."}>So the first step in Chandigarh is simple: measure the actual direction with a compass on site, degree by degree, and only then decide. Our <a href="/compass">online compass</a> gives you a first idea at home; the final reading is taken with proper instruments during the consultation.</p>
        </div>
      </section>
      <section id="kothi-flat">
        <div className="wrap">
          <h2 data-en={"Sector house or new builder flat — the check is different"} data-hi={"Sector kothi ho ya naya builder flat — check dono ka alag hota hai"}>Sector house or new builder flat — the check is different</h2>
          <p data-en={"In the older sectors, most homes are independent houses: your own plot, your own map, and full freedom to place the entrance, kitchen and bedrooms in the right directions before building. Here the Vastu work is mostly done on paper, at the map stage."} data-hi={"Purane sectors mein zyada tar ghar kothi hain: apna plot, apna map, aur banane se pehle entrance, kitchen aur bedroom correct direction mein rakhne ki poori freedom. Yahan Vastu ka kaam zyada tar paper par, map stage par hi ho jata hai."}>In the older sectors, most homes are independent houses: your own plot, your own map, and full freedom to place the entrance, kitchen and bedrooms in the right directions before building. Here the Vastu work is mostly done on paper, at the map stage.</p>
          <p data-en={"In a builder flat the map is already fixed. You cannot move the kitchen or the entrance — you can only choose the right flat, the right tower side, and then place things well inside. That is why a flat should be checked <strong>before booking</strong>, when you still have a choice. Our kitchen guide for Tricity flats explains this in detail: <a href=\"/blog/kitchen-vastu-builder-flats-chandigarh-tricity\">Kitchen Vastu for Builder Flats in Chandigarh &amp; Tricity</a>."} data-hi={"Builder flat mein map pehle se fixed hota hai. Kitchen ya entrance shift nahi ho sakta — aap sirf correct flat, correct tower side choose kar sakte hain, aur phir andar items correct place par rakh sakte hain. Isi liye flat <strong>booking se pehle</strong> check hona chahiye, jab choice aapke haath mein hai. Tricity flats ke liye hamari kitchen guide isey detail mein samjhati hai: <a href=\"/blog/kitchen-vastu-builder-flats-chandigarh-tricity\">Kitchen Vastu for Builder Flats in Chandigarh &amp; Tricity</a>."}>In a builder flat the map is already fixed. You cannot move the kitchen or the entrance — you can only choose the right flat, the right tower side, and then place things well inside. That is why a flat should be checked <strong>before booking</strong>, when you still have a choice. Our kitchen guide for Tricity flats explains this in detail: <a href="/blog/kitchen-vastu-builder-flats-chandigarh-tricity">Kitchen Vastu for Builder Flats in Chandigarh &amp; Tricity</a>.</p>
        </div>
      </section>
      <section id="check">
        <div className="wrap">
          <h2 data-en={"What we check in a Chandigarh home"} data-hi={"Chandigarh ke ghar mein hum kya-kya check karte hain"}>What we check in a Chandigarh home</h2>
          <p data-en={"<strong>Entrance:</strong> which pad the main door falls on, measured in degrees — not just “which side”. <strong>Kitchen:</strong> South-East is preferred, North-West is the second option; stove place and the side you face while cooking. <strong>Master bedroom:</strong> South-West side and sleeping direction, for stable rest. <strong>Prayer room, toilet and staircase:</strong> their corners against the 16-direction reading. <strong>Centre of the home:</strong> kept clear and light, so the home keeps its peace."} data-hi={"<strong>Entrance:</strong> main door kis pad par padta hai, degree mein measure karke — sirf “kis side” nahi. <strong>Kitchen:</strong> South-East best hai, North-West dusra option; gas stove ki place aur khana banate waqt face kis side ho. <strong>Master bedroom:</strong> South-West side aur sone ki direction, taaki rest stable rahe. <strong>Mandir, toilet aur staircase:</strong> inke corner 16-direction reading ke according. <strong>Ghar ka centre:</strong> clear aur light rakha jaye, taaki ghar ki shanti bani rahe."}><strong>Entrance:</strong> which pad the main door falls on, measured in degrees — not just “which side”. <strong>Kitchen:</strong> South-East is preferred, North-West is the second option; stove place and the side you face while cooking. <strong>Master bedroom:</strong> South-West side and sleeping direction, for stable rest. <strong>Prayer room, toilet and staircase:</strong> their corners against the 16-direction reading. <strong>Centre of the home:</strong> kept clear and light, so the home keeps its peace.</p>
          <p data-en={"Buying a ready home in Tricity? Read this first: <a href=\"/blog/chandigarh-ready-home-vastu-check\">Chandigarh / Tricity ready-home Vastu check</a>. Concept layouts are on our <a href=\"/vastu-maps\">Sample Concept Plans</a> page."} data-hi={"Tricity mein ready home le rahe hain? Pehle ye padhein: <a href=\"/blog/chandigarh-ready-home-vastu-check\">Chandigarh / Tricity ready-home Vastu check</a>. Concept layouts hamare <a href=\"/vastu-maps\">Sample Map Dekhein</a> page par hain."}>Buying a ready home in Tricity? Read this first: <a href="/blog/chandigarh-ready-home-vastu-check">Chandigarh / Tricity ready-home Vastu check</a>. Concept layouts are on our <a href="/vastu-maps">Sample Concept Plans</a> page.</p>
        </div>
      </section>
      <section id="todphod">
        <div className="wrap">
          <h2 data-en={"Practical solutions, without unnecessary demolition"} data-hi={"Practical solutions, bina zaroorat tod-phod ke"}>Practical solutions, without unnecessary demolition</h2>
          <p data-en={"Most Chandigarh homes do not need breaking. First we change what can move: bed and cabinet placement, stove and sink side, colours, light and ventilation. Walls are discussed only when no other way is left, and that too is always your decision."} data-hi={"Chandigarh ke zyada tar gharon mein tod-phod ki zaroorat nahi padti. Pehle wahi change karte hain jo hil sakta hai: bed aur cabinet ki placement, stove aur sink ki side, colour, light aur ventilation. Wall ki baat tabhi aati hai jab dusra way na bache, aur woh bhi hamesha aapka decision hota hai."}>Most Chandigarh homes do not need breaking. First we change what can move: bed and cabinet placement, stove and sink side, colours, light and ventilation. Walls are discussed only when no other way is left, and that too is always your decision.</p>
          <p data-en={"You get a clear written report: what is correct, what should change, and in what order — so you can do it step by step, at your own pace."} data-hi={"Aapko saaf written report milti hai: kya correct hai, kya change karna chahiye, aur kis order mein — taaki aap step by step, apni speed se kar sakein."}>You get a clear written report: what is correct, what should change, and in what order — so you can do it step by step, at your own pace.</p>
        </div>
      </section>
      <section id="team">
        <div className="wrap">
          <h2 data-en={"Who does the work"} data-hi={"Kaam kaun karta hai"}>Who does the work</h2>
          <p data-en={"<strong>Rajiv Garg</strong>, CEO &amp; Principal Consultant of EcoVastu Spaces, Diploma in Civil Engineering, with 30+ years of site experience. The site reading and the final advice come from him personally."} data-hi={"<strong>Rajiv Garg ji</strong>, EcoVastu Spaces ke CEO &amp; Principal Consultant, Diploma in Civil Engineering, 30+ years ke site experience ke saath. Site reading aur final advice unhi ki side se aati hai."}><strong>Rajiv Garg</strong>, CEO &amp; Principal Consultant of EcoVastu Spaces, Diploma in Civil Engineering, with 30+ years of site experience. The site reading and the final advice come from him personally.</p>
          <p data-en={"<strong>Geeta Garg</strong> leads interior design and client coordination, so the Vastu changes and the interior look move together, not against each other."} data-hi={"<strong>Geeta Garg</strong> interior design aur client coordination lead karti hain, taaki Vastu changes aur interior look saath-saath chalein, ek dusre ke against nahi."}><strong>Geeta Garg</strong> leads interior design and client coordination, so the Vastu changes and the interior look move together, not against each other.</p>
          <p data-en={"We serve Chandigarh and the Tricity by appointment, along with the other areas listed on our <a href=\"/areas\">Areas We Serve</a> page. Online consultation is available across India and abroad."} data-hi={"Hum Chandigarh aur Tricity mein appointment se serve karte hain, baaki areas hamare <a href=\"/areas\">Areas We Serve</a> page par diye hain. Online consultation poore India aur abroad ke liye available hai."}>We serve Chandigarh and the Tricity by appointment, along with the other areas listed on our <a href="/areas">Areas We Serve</a> page. Online consultation is available across India and abroad.</p>
        </div>
      </section>
      <section id="faq">
        <div className="wrap">
          <h2>FAQ</h2>
          <div className="faq-list">
        <details><summary><span className="faq-n" aria-hidden="true">01</span><span className="qcol"><span data-en={"I am buying a flat in Chandigarh. When should I get the Vastu check done?"} data-hi={"Main Chandigarh mein flat le raha hoon. Vastu check kab karwana chahiye?"}>I am buying a flat in Chandigarh. When should I get the Vastu check done?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — answer andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en={"Before booking, while you still have a choice of flat and tower side. Send the project map and the flat number options on WhatsApp; the direction of each option is measured and compared, so you book the better one."} data-hi={"Booking se pehle, jab flat aur tower side ki choice aapke haath mein hai. Project ka map aur flat number ke options WhatsApp par bhej dijiye; har option ki direction measure karke compare ki jati hai, taaki aap better wala book karein."}>Before booking, while you still have a choice of flat and tower side. Send the project map and the flat number options on WhatsApp; the direction of each option is measured and compared, so you book the better one.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">02</span><span className="qcol"><span data-en={"My flat is already booked and the kitchen is not in the South-East. Is it a problem?"} data-hi={"Mera flat book ho chuka hai aur kitchen South-East mein nahi hai. Kya ye problem hai?"}>My flat is already booked and the kitchen is not in the South-East. Is it a problem?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — answer andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en={"Not always. North-West is the second accepted option, and inside the kitchen the stove place, sink side and facing while cooking matter a lot. Most such cases are handled with placement changes, without unnecessary demolition."} data-hi={"Hamesha nahi. North-West dusra accepted option hai, aur kitchen ke andar stove ki place, sink ki side aur khana banate waqt face kis side hai — ye bahut matter karta hai. Zyada tar aise case placement changes se handle ho jate hain, bina zaroorat tod-phod ke."}>Not always. North-West is the second accepted option, and inside the kitchen the stove place, sink side and facing while cooking matter a lot. Most such cases are handled with placement changes, without unnecessary tod-phod.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">03</span><span className="qcol"><span data-en={"The brochure says north-facing. Can I trust that?"} data-hi={"Brochure mein north-facing likha hai. Kya is par trust kar sakte hain?"}>The brochure says north-facing. Can I trust that?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — answer andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en={"Treat it as a rough idea only. Chandigarh's sector grid is angled to true north, so the actual facing is often a few degrees off. The real direction should be measured on site with a compass before a final decision."} data-hi={"Usey sirf ek rough idea samjhein. Chandigarh ka sector grid actual north se tedha hai, is liye actual facing aksar kuch degree idhar-udhar hoti hai. Final decision se pehle actual direction site par compass se measure honi chahiye."}>Treat it as a rough idea only. Chandigarh's sector grid is angled to true north, so the actual facing is often a few degrees off. The real direction should be measured on site with a compass before a final decision.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">04</span><span className="qcol"><span data-en={"Do you visit Chandigarh, or is it online only?"} data-hi={"Aap Chandigarh visit karte hain, ya sirf online hai?"}>Do you visit Chandigarh, or is it online only?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — answer andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en={"Both. Chandigarh and Tricity visits are by appointment. If a visit is not possible, send your map, city and flat details on WhatsApp and the same 16-direction reading and written report are done online."} data-hi={"Dono. Chandigarh aur Tricity visit appointment se hoti hai. Agar visit possible na ho to apna map, city aur flat ki detail WhatsApp par bhej dijiye — wahi 16-direction reading aur written report online ho jati hai."}>Both. Chandigarh and Tricity visits are by appointment. If a visit is not possible, send your map, city and flat details on WhatsApp and the same 16-direction reading and written report are done online.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">05</span><span className="qcol"><span data-en={"What are the consultation fees?"} data-hi={"Consultation ki fees kitni hai?"}>What are the consultation fees?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — answer andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en={"Fees depend on the home — flat, house or plot — so they are shared clearly on WhatsApp first, along with the full process, before any work starts. That way neither side's time is wasted."} data-hi={"Fees ghar par depend karti hai — flat, kothi ya plot — is liye woh WhatsApp par pehle saaf bata di jati hai, poore process ke saath, kaam shuru hone se pehle. Isse dono side ka time waste nahi hota."}>Fees depend on the home — flat, house or plot — so they are shared clearly on WhatsApp first, along with the full process, before any work starts. That way neither side's time is wasted.</p></div></details>
          </div>
          <div className="note-box">
            <p data-en={"Because every flat has a different map, the final decision for your home should be taken only after seeing the full map. If you are serious about a proper check, send your map with your city and flat details on WhatsApp. The consultation fees and process will be shared clearly on WhatsApp first, so neither side's time is wasted."} data-hi={"Kyunki har flat ka map alag hota hai, isliye apne ghar ka final decision poora map dekh kar hi lena chahiye. Agar aap proper check ke liye serious hain to apna map, city aur flat ki detail WhatsApp par bhej dijiye. Consultation ki fees aur process WhatsApp par pehle saaf bata diya jayega, taaki dono side ka time waste na ho."}>Because every flat has a different map, the final decision for your home should be taken only after seeing the full map. If you are serious about a proper check, send your map with your city and flat details on WhatsApp. The consultation fees and process will be shared clearly on WhatsApp first, so neither side's time is wasted.</p>
            <div className="ctas" style={{ marginTop: "16px" }}><a className="btn btn-wa" href="https://wa.me/917710788800?text=Ji%2C%20mera%20ghar%2Fflat%20Chandigarh%20mein%20hai.%20Main%20apna%20map%2C%20city%20aur%20flat%20ki%20detail%20bhej%20raha%20hoon.%20Consultation%20ki%20fees%20aur%20process%20bata%20dijiye." target="_blank" rel="noopener"><span data-en="Send your map to get consultation details" data-hi="Map bhej kar consultation ki detail lein">Send your map to get consultation details</span></a></div>
          </div>
        </div>
      </section>
    </>
  );
}
