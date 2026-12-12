import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Consultant in Sangrur | EcoVastu Spaces — Rajiv Garg", description: "Sangrur mein plot liya hai ya map banwana hai? EcoVastu Spaces se construction se pehle Vastu check karwayein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800.", path: "/vastu-consultant-sangrur" });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#business",
      "name": "EcoVastu Spaces",
      "url": "https://www.ecovastuspaces.com/vastu-consultant-sangrur",
      "telephone": "+91-77107-88800",
      "image": "https://www.ecovastuspaces.com/images/hero.webp",
      "logo": "https://www.ecovastuspaces.com/images/logo.png",
      "areaServed": [
        "Sangrur",
        "Punjab",
        "Haryana",
        "Himachal Pradesh",
        "Chandigarh Tricity",
        "Worldwide (online)"
      ],
      "founder": {
        "@type": "Person",
        "name": "Rajiv Garg",
        "jobTitle": "Principal Consultant",
        "description": "Diploma in Civil Engineering. 30+ years of practice."
      },
      "employee": {
        "@type": "Person",
        "name": "Geeta Garg",
        "jobTitle": "Interior Designer",
        "description": "Diploma in Interior Design. Leads interior design, client coordination and follow-up."
      }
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
            "text": "Koi facing kharab nahi hoti, entrance pada sahi hona chahiye. East, north, west, south — har facing ka sahi pada alag hai."
          }
        },
        {
          "@type": "Question",
          "name": "Sunam ya Dhuri se bhi visit hoti hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan, Sangrur district ke sab kasbon mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein."
          }
        },
        {
          "@type": "Question",
          "name": "Ghar bana hua hai, dukaan ka Vastu bhi hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hota hai. Dukaan, office, factory — entrance, cash counter aur owner ki seat ki placement check hoti hai, bina tod-phod pehle."
          }
        },
        {
          "@type": "Question",
          "name": "Report milti hai ya sirf baat hoti hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Clear written report milti hai, simple Hindi, Punjabi ya English mein samjha kar. Baad mein bhi follow-up support rehta hai."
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
            "text": "Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi, vendor commission nahi."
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
            <b data-en="SEEDHA JAWAB" data-hi="SEEDHA JAWAB">SEEDHA JAWAB</b>
            <p data-en="Sangrur mein plot liya hai ya map banwana hai? EcoVastu Spaces se construction se pehle Vastu check karwayein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800." data-hi="Sangrur mein plot liya hai ya map banwana hai? EcoVastu Spaces se construction se pehle Vastu check karwayein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800.">Sangrur mein plot liya hai ya map banwana hai? EcoVastu Spaces se construction se pehle Vastu check karwayein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800.</p>
            <div className="ctas" style={{ marginTop: "16px" }}><a className="btn btn-wa" href="https://wa.me/917710788800?text=Namaste%2C%20mujhe%20Sangrur%20mein%20Vastu%20consultation%20chahiye" target="_blank" rel="noopener"><span data-en="WhatsApp par baat karein" data-hi="WhatsApp par baat karein">WhatsApp par baat karein</span></a></div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="area-grid">
      <div className="area-card">
        <p data-en="Sangrur mein aksar galti map stage par hoti hai: entrance galat pada par, kitchen galat zone mein. Drawing theek karna muft jaisa hai, bana ghar theek karna lakhon ka. Isi liye hamara kaam plot aur map se shuru hota hai." data-hi="Sangrur mein aksar galti map stage par hoti hai: entrance galat pada par, kitchen galat zone mein. Drawing theek karna muft jaisa hai, bana ghar theek karna lakhon ka. Isi liye hamara kaam plot aur map se shuru hota hai.">Sangrur mein aksar galti map stage par hoti hai: entrance galat pada par, kitchen galat zone mein. Drawing theek karna muft jaisa hai, bana ghar theek karna lakhon ka. Isi liye hamara kaam plot aur map se shuru hota hai.</p>
      </div>
      <div className="area-card">
        <h2 data-en="Bharosa kyun" data-hi="Bharosa kyun">Bharosa kyun</h2>
        <p data-en="Bharosa kyun: site visit Rajiv Garg khud karte hain, scientific instruments se measurement hoti hai, interior Geeta Garg lead karti hain. Architecture, interior aur Vastu specialists ki professional team, ek hi contact — EcoVastu Spaces. 1968 se family legacy." data-hi="Bharosa kyun: site visit Rajiv Garg khud karte hain, scientific instruments se measurement hoti hai, interior Geeta Garg lead karti hain. Architecture, interior aur Vastu specialists ki professional team, ek hi contact — EcoVastu Spaces. 1968 se family legacy.">Bharosa kyun: site visit Rajiv Garg khud karte hain, scientific instruments se measurement hoti hai, interior Geeta Garg lead karti hain. Architecture, interior aur Vastu specialists ki professional team, ek hi contact — EcoVastu Spaces. 1968 se family legacy.</p>
      </div>
      <div className="area-card">
        <h2 data-en="Sangrur ke liye services" data-hi="Sangrur ke liye services">Sangrur ke liye services</h2>
        <p data-en="Sangrur ke liye services: Plot Vastu Check · Vastu House Maps · Bane Ghar, Factory aur Dukaan ki Consultation · Interior Design · Design + Build" data-hi="Sangrur ke liye services: Plot Vastu Check · Vastu House Maps · Bane Ghar, Factory aur Dukaan ki Consultation · Interior Design · Design + Build">Sangrur ke liye services: Plot Vastu Check · Vastu House Maps · Bane Ghar, Factory aur Dukaan ki Consultation · Interior Design · Design + Build</p>
      </div>
      <div className="area-card">
        <h2 data-en="Shuruaat aise karein" data-hi="Shuruaat aise karein">Shuruaat aise karein</h2>
        <p data-en="Shuruaat aise karein: plot ka size, facing aur map ki photo WhatsApp par bhejein. +91 77107 88800. Clear jawab milega ki visit chahiye ya online kaafi hai." data-hi="Shuruaat aise karein: plot ka size, facing aur map ki photo WhatsApp par bhejein. +91 77107 88800. Clear jawab milega ki visit chahiye ya online kaafi hai.">Shuruaat aise karein: plot ka size, facing aur map ki photo WhatsApp par bhejein. +91 77107 88800. Clear jawab milega ki visit chahiye ya online kaafi hai.</p>
      </div>
      <div className="area-card">
        <h2 data-en="Areas" data-hi="Areas">Areas</h2>
        <p data-en="Areas: Sangrur, Sunam, Dhuri, Lehragaga, Longowal. On-site Punjab, Haryana, Himachal, Tricity. Online India aur abroad, NRI Australia/Canada/UK." data-hi="Areas: Sangrur, Sunam, Dhuri, Lehragaga, Longowal. On-site Punjab, Haryana, Himachal, Tricity. Online India aur abroad, NRI Australia/Canada/UK.">Areas: Sangrur, Sunam, Dhuri, Lehragaga, Longowal. On-site Punjab, Haryana, Himachal, Tricity. Online India aur abroad, NRI Australia/Canada/UK.</p>
      </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2 data-en="Sawal-Jawab (FAQ)" data-hi="Sawal-Jawab (FAQ)">Sawal-Jawab (FAQ)</h2>
          <div className="faq-list">
        <details><summary><span className="faq-n" aria-hidden="true">01</span><span className="qcol"><span data-en="Map ban gaya hai, ab Vastu check ka fayda hai?" data-hi="Map ban gaya hai, ab Vastu check ka fayda hai?">Map ban gaya hai, ab Vastu check ka fayda hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Haan, agar construction shuru nahi hua. Drawing mein chhoti tabdeeli se entrance aur kitchen sahi zone mein aa jaate hain." data-hi="Haan, agar construction shuru nahi hua. Drawing mein chhoti tabdeeli se entrance aur kitchen sahi zone mein aa jaate hain.">Haan, agar construction shuru nahi hua. Drawing mein chhoti tabdeeli se entrance aur kitchen sahi zone mein aa jaate hain.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">02</span><span className="qcol"><span data-en="Plot ki facing kaun si sabse achhi hoti hai?" data-hi="Plot ki facing kaun si sabse achhi hoti hai?">Plot ki facing kaun si sabse achhi hoti hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Koi facing kharab nahi hoti, entrance pada sahi hona chahiye. East, north, west, south — har facing ka sahi pada alag hai." data-hi="Koi facing kharab nahi hoti, entrance pada sahi hona chahiye. East, north, west, south — har facing ka sahi pada alag hai.">Koi facing kharab nahi hoti, entrance pada sahi hona chahiye. East, north, west, south — har facing ka sahi pada alag hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">03</span><span className="qcol"><span data-en="Sunam ya Dhuri se bhi visit hoti hai?" data-hi="Sunam ya Dhuri se bhi visit hoti hai?">Sunam ya Dhuri se bhi visit hoti hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Haan, Sangrur district ke sab kasbon mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein." data-hi="Haan, Sangrur district ke sab kasbon mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein.">Haan, Sangrur district ke sab kasbon mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">04</span><span className="qcol"><span data-en="Ghar bana hua hai, dukaan ka Vastu bhi hota hai?" data-hi="Ghar bana hua hai, dukaan ka Vastu bhi hota hai?">Ghar bana hua hai, dukaan ka Vastu bhi hota hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Hota hai. Dukaan, office, factory — entrance, cash counter aur owner ki seat ki placement check hoti hai, bina tod-phod pehle." data-hi="Hota hai. Dukaan, office, factory — entrance, cash counter aur owner ki seat ki placement check hoti hai, bina tod-phod pehle.">Hota hai. Dukaan, office, factory — entrance, cash counter aur owner ki seat ki placement check hoti hai, bina tod-phod pehle.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">05</span><span className="qcol"><span data-en="Report milti hai ya sirf baat hoti hai?" data-hi="Report milti hai ya sirf baat hoti hai?">Report milti hai ya sirf baat hoti hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Clear written report milti hai, simple Hindi, Punjabi ya English mein samjha kar. Baad mein bhi follow-up support rehta hai." data-hi="Clear written report milti hai, simple Hindi, Punjabi ya English mein samjha kar. Baad mein bhi follow-up support rehta hai.">Clear written report milti hai, simple Hindi, Punjabi ya English mein samjha kar. Baad mein bhi follow-up support rehta hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">06</span><span className="qcol"><span data-en="Bana hua ghar hai, deewar todni padegi kya?" data-hi="Bana hua ghar hai, deewar todni padegi kya?">Bana hua ghar hai, deewar todni padegi kya?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Zaroori nahi. Pehle placement aur room-use se correction hoti hai. Tod-phod aakhri option hai, wo bhi aapki marzi se." data-hi="Zaroori nahi. Pehle placement aur room-use se correction hoti hai. Tod-phod aakhri option hai, wo bhi aapki marzi se.">Zaroori nahi. Pehle placement aur room-use se correction hoti hai. Tod-phod aakhri option hai, wo bhi aapki marzi se.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">07</span><span className="qcol"><span data-en="Visit par kaun aata hai?" data-hi="Visit par kaun aata hai?">Visit par kaun aata hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Rajiv Garg khud. Measurement scientific instruments se hoti hai, phone compass se nahi, taaki degree galat na ho." data-hi="Rajiv Garg khud. Measurement scientific instruments se hoti hai, phone compass se nahi, taaki degree galat na ho.">Rajiv Garg khud. Measurement scientific instruments se hoti hai, phone compass se nahi, taaki degree galat na ho.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">08</span><span className="qcol"><span data-en="Online mein kya bhejun?" data-hi="Online mein kya bhejun?">Online mein kya bhejun?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Map, facing aur photos WhatsApp par. Wahi written report milegi jo site visit par milti hai." data-hi="Map, facing aur photos WhatsApp par. Wahi written report milegi jo site visit par milti hai.">Map, facing aur photos WhatsApp par. Wahi written report milegi jo site visit par milti hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">09</span><span className="qcol"><span data-en="Fees?" data-hi="Fees?">Fees?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi, vendor commission nahi." data-hi="Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi, vendor commission nahi.">Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi, vendor commission nahi.</p></div></details>
          </div>
          <div className="note-box"><span data-en="Apna sawal yahan nahi mila? WhatsApp par seedha pooch lein: +91 77107 88800." data-hi="Apna sawal yahan nahi mila? WhatsApp par seedha pooch lein: +91 77107 88800.">Apna sawal yahan nahi mila? WhatsApp par seedha pooch lein: +91 77107 88800.</span> <a href="https://wa.me/917710788800" target="_blank" rel="noopener">WhatsApp +91 77107 88800</a></div>
        </div>
      </section>
    </>
  );
}
