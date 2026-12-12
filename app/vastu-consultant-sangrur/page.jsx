import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Consultant in Sangrur | EcoVastu Spaces — Rajiv Garg", description: "Sangrur mein plot liya hai ya map banwana hai? EcoVastu Spaces se construction se pehle Vastu check karwayein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800.", path: "/vastu-consultant-sangrur" });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#webpage",
      "url": "https://www.ecovastuspaces.com/vastu-consultant-sangrur",
      "name": "Vastu Consultant in Sangrur | EcoVastu Spaces — Rajiv Garg",
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "breadcrumb": {
        "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#breadcrumb",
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
          "name": "Vastu Consultant in Sangrur",
          "item": "https://www.ecovastuspaces.com/vastu-consultant-sangrur"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#service",
      "name": "Vastu Consultation in Sangrur",
      "description": "Vastu consultation, Vastu house maps, interior design and design + build in Sangrur, Punjab — exact direction measurement, practical remedies without unnecessary demolition.",
      "provider": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "areaServed": [
        "Sangrur",
        "Sunam",
        "Dhuri",
        "Lehragaga",
        "Longowal",
        "Bhawanigarh",
        "Dirba",
        "Moonak",
        "Khanauri",
        "Cheema"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Map ban gaya hai, ab Vastu check ka fayda hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan, agar construction shuru nahi hua. Drawing mein chhoti tabdeeli se entrance aur kitchen sahi zone mein aa jaate hain."
          }
        },
        {
          "@type": "Question",
          "name": "Plot ki facing kaun si sabse achhi hoti hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Koi facing kharab nahi hoti, entrance pad sahi hona chahiye. East, north, west, south — har facing ka sahi pad alag hai."
          }
        },
        {
          "@type": "Question",
          "name": "Kya aap Sunam aur Dhuri mein Vastu ke liye aate hain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan, Sangrur district ke sab kasbon mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein."
          }
        },
        {
          "@type": "Question",
          "name": "Dukaan ka Vastu bhi hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hota hai. Entrance, display area, billing counter, store, toilet etc. check hote hain, bina tod-phod pehle."
          }
        },
        {
          "@type": "Question",
          "name": "Factory ka Vastu bhi hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hota hai. Entrance, office, production area, store, pantry, retiring room, toilet etc. check hote hain."
          }
        },
        {
          "@type": "Question",
          "name": "Report milti hai ya sirf baat hoti hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Clear written report milti hai, simple bhasha mein samjha kar, as per client's need Hindi, Punjabi ya English mein. Baad mein bhi follow-up support rehta hai."
          }
        },
        {
          "@type": "Question",
          "name": "Bana hua ghar hai, deewar todni padegi kya?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Zaroori nahi. Pehle placement aur room-use se correction hoti hai. Tod-phod aakhri option hai, wo bhi aapki marzi se."
          }
        },
        {
          "@type": "Question",
          "name": "Visit par kaun aata hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Rajiv Garg khud. Measurement scientific instruments se hoti hai, phone compass se nahi, taaki degree galat na ho."
          }
        },
        {
          "@type": "Question",
          "name": "Online mein kya bhejun?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Map, facing aur photos WhatsApp par. Wahi written report milegi jo site visit par milti hai."
          }
        },
        {
          "@type": "Question",
          "name": "Fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi."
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
          <p className="kicker" data-en="EcoVastu Spaces · Sangrur, Punjab" data-hi="EcoVastu Spaces · Sangrur, Punjab">EcoVastu Spaces · Sangrur, Punjab</p>
          <h1 data-en="Vastu Consultant in Sangrur" data-hi="Vastu Consultant in Sangrur">Vastu Consultant in Sangrur</h1>
          <div className="note-box">
            <b data-en="SHORT ANSWER" data-hi="SEEDHA JAWAB">SEEDHA JAWAB</b>
            <p data-en="Bought a plot in Sangrur, or getting a house map made? Have the Vastu checked before construction with EcoVastu Spaces — Rajiv Garg, 30+ years of site experience, exact degree reading. WhatsApp +91 77107 88800." data-hi="Sangrur mein plot liya hai ya map banwana hai? EcoVastu Spaces se construction se pehle Vastu check karwayein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800.">Sangrur mein plot liya hai ya map banwana hai? EcoVastu Spaces se construction se pehle Vastu check karwayein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800.</p>
            <div className="ctas" style={{ marginTop: "16px" }}><a className="btn btn-wa" href="https://wa.me/917710788800?text=Namaste%2C%20mujhe%20Sangrur%20mein%20Vastu%20consultation%20chahiye" target="_blank" rel="noopener"><span data-en="Talk on WhatsApp" data-hi="WhatsApp par baat karein">WhatsApp par baat karein</span></a></div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="area-grid">
      <div className="area-card">
        <p data-en="In Sangrur, the mistake often happens at the map stage: the entrance in the wrong pada, the kitchen in the wrong zone. Correcting a drawing costs almost nothing; correcting a built house costs lakhs. That is why our work begins with the plot and the map." data-hi="Sangrur mein aksar galti map stage par hoti hai: entrance galat pad par, kitchen galat zone mein. Drawing theek karna muft jaisa hai, bana ghar theek karna lakhon ka. Isi liye hamara kaam plot aur map se shuru hota hai.">Sangrur mein aksar galti map stage par hoti hai: entrance galat pad par, kitchen galat zone mein. Drawing theek karna muft jaisa hai, bana ghar theek karna lakhon ka. Isi liye hamara kaam plot aur map se shuru hota hai.</p>
      </div>
      <div className="area-card">
        <h2 data-en="Why clients trust us" data-hi="Bharosa kyun">Bharosa kyun</h2>
        <p data-en="Why clients trust us: every site visit is conducted personally by Rajiv Garg, measurement is done with scientific instruments, and interiors are led by Geeta Garg. A professional team of architecture, interior and Vastu specialists, with one point of contact — EcoVastu Spaces. Family legacy since 1968. 4.9 rating on Google, 64 reviews. Zero demolition in 30+ years of new builds." data-hi="Bharosa kyun: site visit Rajiv Garg khud karte hain, scientific instruments se measurement hoti hai, interior Geeta Garg lead karti hain. Architecture, interior aur Vastu specialists ki professional team, ek hi contact — EcoVastu Spaces. 1968 se family legacy. Google par 4.9 rating, 64 reviews. 30+ years ke naye gharon mein zero demolition.">Bharosa kyun: site visit Rajiv Garg khud karte hain, scientific instruments se measurement hoti hai, interior Geeta Garg lead karti hain. Architecture, interior aur Vastu specialists ki professional team, ek hi contact — EcoVastu Spaces. 1968 se family legacy. Google par 4.9 rating, 64 reviews. 30+ years ke naye gharon mein zero demolition.</p>
      </div>
      <div className="area-card">
        <h2 data-en="Services for Sangrur" data-hi="Sangrur ke liye services">Sangrur ke liye services</h2>
        <p data-en="Services for Sangrur: Plot Vastu Check · Vastu House Maps · Consultation for Built Homes, Factories and Shops · Interior Design · Design + Build" data-hi="Sangrur ke liye services: Plot Vastu Check · Vastu House Maps · Bane Ghar, Factory aur Dukaan ki Consultation · Interior Design · Design + Build">Sangrur ke liye services: Plot Vastu Check · Vastu House Maps · Bane Ghar, Factory aur Dukaan ki Consultation · Interior Design · Design + Build</p>
      </div>
      <div className="area-card">
        <h2 data-en="How to begin" data-hi="Shuruaat aise karein">Shuruaat aise karein</h2>
        <p data-en="How to begin: send the plot size, facing and a photo of the map on WhatsApp. +91 77107 88800. You will get a clear answer on whether a visit is needed or an online consultation is enough." data-hi="Shuruaat aise karein: plot ka size, facing aur map ki photo WhatsApp par bhejein. +91 77107 88800. Clear jawab milega ki visit chahiye ya online kaafi hai.">Shuruaat aise karein: plot ka size, facing aur map ki photo WhatsApp par bhejein. +91 77107 88800. Clear jawab milega ki visit chahiye ya online kaafi hai.</p>
      </div>
      <div className="area-card">
        <h2 data-en="Areas" data-hi="Areas">Areas</h2>
        <p data-en="Areas: Sangrur, Sunam, Dhuri, Lehragaga, Longowal, Bhawanigarh, Dirba, Moonak, Khanauri, Cheema. On-site across Punjab, Haryana, Himachal and the Tricity. Online across India and abroad, including NRIs in Australia, Canada and the UK." data-hi="Areas: Sangrur, Sunam, Dhuri, Lehragaga, Longowal, Bhawanigarh, Dirba, Moonak, Khanauri, Cheema. On-site Punjab, Haryana, Himachal, Tricity. Online India aur abroad, NRI Australia/Canada/UK.">Areas: Sangrur, Sunam, Dhuri, Lehragaga, Longowal, Bhawanigarh, Dirba, Moonak, Khanauri, Cheema. On-site Punjab, Haryana, Himachal, Tricity. Online India aur abroad, NRI Australia/Canada/UK.</p>
      </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2 data-en="Questions and Answers (FAQ)" data-hi="Sawal-Jawab (FAQ)">Sawal-Jawab (FAQ)</h2>
          <div className="faq-list">
        <details><summary><span className="faq-n" aria-hidden="true">01</span><span className="qcol"><span data-en="The map is already made. Is a Vastu check still useful?" data-hi="Map ban gaya hai, ab Vastu check ka fayda hai?">Map ban gaya hai, ab Vastu check ka fayda hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Yes, if construction has not begun. A small change in the drawing can bring the entrance and kitchen into the correct zones." data-hi="Haan, agar construction shuru nahi hua. Drawing mein chhoti tabdeeli se entrance aur kitchen sahi zone mein aa jaate hain.">Haan, agar construction shuru nahi hua. Drawing mein chhoti tabdeeli se entrance aur kitchen sahi zone mein aa jaate hain.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">02</span><span className="qcol"><span data-en="Which facing is considered good for a plot?" data-hi="Plot ki facing kaun si sabse achhi hoti hai?">Plot ki facing kaun si sabse achhi hoti hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="No facing is bad in itself; the entrance pada must be correct. East, north, west or south — the correct pada differs for each facing." data-hi="Koi facing kharab nahi hoti, entrance pad sahi hona chahiye. East, north, west, south — har facing ka sahi pad alag hai.">Koi facing kharab nahi hoti, entrance pad sahi hona chahiye. East, north, west, south — har facing ka sahi pad alag hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">03</span><span className="qcol"><span data-en="Do you also come to Sunam and Dhuri for Vastu?" data-hi="Kya aap Sunam aur Dhuri mein Vastu ke liye aate hain?">Kya aap Sunam aur Dhuri mein Vastu ke liye aate hain?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Yes, on-site visits are made by appointment across all towns of Sangrur district. Please send the map on WhatsApp first." data-hi="Haan, Sangrur district ke sab kasbon mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein.">Haan, Sangrur district ke sab kasbon mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">04</span><span className="qcol"><span data-en="Do you also do Vastu for shops?" data-hi="Dukaan ka Vastu bhi hota hai?">Dukaan ka Vastu bhi hota hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Yes. The entrance, display area, billing counter, store, toilet etc. are checked, without demolition first." data-hi="Hota hai. Entrance, display area, billing counter, store, toilet etc. check hote hain, bina tod-phod pehle.">Hota hai. Entrance, display area, billing counter, store, toilet etc. check hote hain, bina tod-phod pehle.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">05</span><span className="qcol"><span data-en="Do you also do Vastu for factories?" data-hi="Factory ka Vastu bhi hota hai?">Factory ka Vastu bhi hota hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Yes. The entrance, office, production area, store, pantry, retiring room, toilet etc. are checked." data-hi="Hota hai. Entrance, office, production area, store, pantry, retiring room, toilet etc. check hote hain.">Hota hai. Entrance, office, production area, store, pantry, retiring room, toilet etc. check hote hain.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">06</span><span className="qcol"><span data-en="Is there a report, or only a discussion?" data-hi="Report milti hai ya sirf baat hoti hai?">Report milti hai ya sirf baat hoti hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="You receive a clear written report, explained in simple language, in Hindi, Punjabi or English as per the client’s need. Follow-up support continues afterwards." data-hi="Clear written report milti hai, simple bhasha mein samjha kar, as per client's need Hindi, Punjabi ya English mein. Baad mein bhi follow-up support rehta hai.">Clear written report milti hai, simple bhasha mein samjha kar, as per client's need Hindi, Punjabi ya English mein. Baad mein bhi follow-up support rehta hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">07</span><span className="qcol"><span data-en="The house is already built. Will walls have to be demolished?" data-hi="Bana hua ghar hai, deewar todni padegi kya?">Bana hua ghar hai, deewar todni padegi kya?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Not necessarily. Corrections are made first through placement and room use. Demolition is the last option, and only with your consent." data-hi="Zaroori nahi. Pehle placement aur room-use se correction hoti hai. Tod-phod aakhri option hai, wo bhi aapki marzi se.">Zaroori nahi. Pehle placement aur room-use se correction hoti hai. Tod-phod aakhri option hai, wo bhi aapki marzi se.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">08</span><span className="qcol"><span data-en="Who comes for the visit?" data-hi="Visit par kaun aata hai?">Visit par kaun aata hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Rajiv Garg personally. Measurement is done with scientific instruments, not a phone compass, so the degree is never wrong." data-hi="Rajiv Garg khud. Measurement scientific instruments se hoti hai, phone compass se nahi, taaki degree galat na ho.">Rajiv Garg khud. Measurement scientific instruments se hoti hai, phone compass se nahi, taaki degree galat na ho.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">09</span><span className="qcol"><span data-en="What should I send for an online consultation?" data-hi="Online mein kya bhejun?">Online mein kya bhejun?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="The map, facing and photographs on WhatsApp. You will receive the same written report as in a site visit." data-hi="Map, facing aur photos WhatsApp par. Wahi written report milegi jo site visit par milti hai.">Map, facing aur photos WhatsApp par. Wahi written report milegi jo site visit par milti hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">10</span><span className="qcol"><span data-en="What are the fees?" data-hi="Fees?">Fees?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="They depend on the scope. Send your requirement on WhatsApp — transparent fees, no hidden charges." data-hi="Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi.">Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi.</p></div></details>
          </div>
          <div className="note-box"><span data-en="Did not find your question here? Ask directly on WhatsApp: +91 77107 88800." data-hi="Apna sawal yahan nahi mila? WhatsApp par seedha pooch lein: +91 77107 88800.">Apna sawal yahan nahi mila? WhatsApp par seedha pooch lein: +91 77107 88800.</span> <a href="https://wa.me/917710788800" target="_blank" rel="noopener">WhatsApp +91 77107 88800</a></div>
        </div>
      </section>
    </>
  );
}
