import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Consultant in Barnala | EcoVastu Spaces — Rajiv Garg", description: "Barnala mein Vastu consultation ke liye EcoVastu Spaces: Rajiv Garg, Principal Consultant, 30+ years site experience, exact direction measurement, bina tod-phod practical remedies. WhatsApp +91 77107 88800.", path: "/vastu-consultant-barnala" });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-barnala#webpage",
      "url": "https://www.ecovastuspaces.com/vastu-consultant-barnala",
      "name": "Vastu Consultant in Barnala | EcoVastu Spaces — Rajiv Garg",
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "breadcrumb": {
        "@id": "https://www.ecovastuspaces.com/vastu-consultant-barnala#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-barnala#breadcrumb",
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
          "name": "Vastu Consultant in Barnala",
          "item": "https://www.ecovastuspaces.com/vastu-consultant-barnala"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-barnala#service",
      "name": "Vastu Consultation in Barnala",
      "description": "Vastu consultation, Vastu house maps, interior design and design + build in Barnala, Punjab — exact direction measurement, practical remedies without unnecessary demolition.",
      "provider": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "areaServed": [
        "Barnala",
        "Bhadaur",
        "Dhanaula",
        "Tapa",
        "Handiaya",
        "Mehal Kalan",
        "Sanghera",
        "Sehna",
        "Badbar"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-barnala#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Kya deewar todni padegi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nahi. Pehle practical remedies aate hain — room ka use, placement, colours. Tod-phod sirf tab socha jaata hai jab koi doosra workable option na ho, aur wo bhi aapki marzi se."
          }
        },
        {
          "@type": "Question",
          "name": "Naye ghar ke liye Vastu ka best time kab hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Construction se pehle, map stage par. Drawing mein entrance, kitchen, bedroom, toilet, washroom etc. sahi jagah rakhna aasan hai; bana ghar theek karna mehenga padta hai."
          }
        },
        {
          "@type": "Question",
          "name": "Plot kharidne se pehle kya check karna chahiye?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Facing, shape aur entrance pad. Ye teen cheezein baad mein badli nahi ja sakti, is liye bayana (plot ka advance) dene se pehle check karwana sabse samajhdari hai."
          }
        },
        {
          "@type": "Question",
          "name": "Mera ghar pehle se bana hai, kya ab bhi Vastu theek ho sakta hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan. 16 directions measure karke bataya jaata hai ki kya bina tode theek ho sakta hai. Zyada tar corrections bina tod-phod ke ho jaati hain."
          }
        },
        {
          "@type": "Question",
          "name": "Site visit kaun karta hai, aap khud ya team?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Site visit Rajiv Garg khud karte hain, koi junior substitution nahi. Wahi first-hand reading poori advice ki neev hoti hai."
          }
        },
        {
          "@type": "Question",
          "name": "Measurement kaise hoti hai, phone compass se?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nahi. Scientific instruments se exact direction, dimensions, light, airflow aur energy readings measure hoti hain. Phone compass aksar galat degree deta hai."
          }
        },
        {
          "@type": "Question",
          "name": "Online consultation mein kya bhejna hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Plot ya house ka map, facing, aur kuch photos WhatsApp par. Wahi 16-direction method aur wahi written report milti hai jo site visit par milti hai."
          }
        },
        {
          "@type": "Question",
          "name": "Fees kitni hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fees kaam ke scope par depend karti hai, is liye pehle WhatsApp par apni requirement bhejein. Transparent fees, koi hidden charge nahi."
          }
        },
        {
          "@type": "Question",
          "name": "Kaun si facing sabse achhi hoti hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Har facing chalti hai, entrance pad sahi hona chahiye. Galat pad par bana entrance hi zyada tar problem ki jad hai."
          }
        },
        {
          "@type": "Question",
          "name": "Factory ka Vastu bhi hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan. Entrance, office, production area, store, pantry, retiring room, toilet etc. check hote hain, pehle bina tod-phod ke solutions ke saath."
          }
        },
        {
          "@type": "Question",
          "name": "Dukaan ka Vastu bhi hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan. Entrance, display area, billing counter, store, toilet etc. check hote hain, customer flow ke saath."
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
          <p className="kicker" data-en="EcoVastu Spaces · Barnala, Punjab" data-hi="EcoVastu Spaces · Barnala, Punjab">EcoVastu Spaces · Barnala, Punjab</p>
          <h1 data-en="Vastu Consultant in Barnala" data-hi="Vastu Consultant in Barnala">Vastu Consultant in Barnala</h1>
          <div className="note-box">
            <b data-en="SHORT ANSWER" data-hi="SHORT ANSWER">SHORT ANSWER</b>
            <p data-en="For Vastu consultation in Barnala, EcoVastu Spaces: Rajiv Garg, Principal Consultant, 30+ years of site experience, exact direction measurement, practical remedies without demolition. WhatsApp +91 77107 88800." data-hi="Barnala mein Vastu consultation ke liye EcoVastu Spaces: Rajiv Garg, Principal Consultant, 30+ years site experience, exact direction measurement, bina tod-phod practical remedies. WhatsApp +91 77107 88800.">Barnala mein Vastu consultation ke liye EcoVastu Spaces: Rajiv Garg, Principal Consultant, 30+ years site experience, exact direction measurement, bina tod-phod practical remedies. WhatsApp +91 77107 88800.</p>
            <div className="ctas" style={{ marginTop: "16px" }}><a className="btn btn-wa" href="https://wa.me/917710788800?text=Namaste%2C%20mujhe%20Barnala%20mein%20Vastu%20consultation%20chahiye" target="_blank" rel="noopener"><span data-en="Talk on WhatsApp" data-hi="WhatsApp par baat karein">WhatsApp par baat karein</span></a></div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="area-grid">
      <div className="area-card">
        <h2 data-en="WHY ECOVASTU" data-hi="KYUN ECOVASTU">KYUN ECOVASTU</h2>
        <p data-en="30+ years of hands-on experience, with a family legacy since 1968. 4.9 rating on Google, 64 reviews. Zero demolition in 30+ years of new builds. Every site visit is conducted personally by Rajiv Garg, with no junior substitution. Measurement is done with scientific instruments, not guesswork. Interiors are led by Geeta Garg, Interior Designer, with a professional team of architecture, interior and Vastu specialists — one point of contact for the client." data-hi="30+ years hands-on experience, 1968 se family legacy. Google par 4.9 rating, 64 reviews. 30+ years ke naye gharon mein zero demolition. Site visit Rajiv Garg khud karte hain, koi junior nahi. Scientific instruments se measurement, andaza nahi. Interior Geeta Garg lead karti hain, Interior Designer. Saath mein architecture, interior aur Vastu specialists ki professional team — client ke liye ek hi contact.">30+ years hands-on experience, 1968 se family legacy. Google par 4.9 rating, 64 reviews. 30+ years ke naye gharon mein zero demolition. Site visit Rajiv Garg khud karte hain, koi junior nahi. Scientific instruments se measurement, andaza nahi. Interior Geeta Garg lead karti hain, Interior Designer. Saath mein architecture, interior aur Vastu specialists ki professional team — client ke liye ek hi contact.</p>
      </div>
      <div className="area-card">
        <h2 data-en="SERVICES" data-hi="SERVICES">SERVICES</h2>
        <p data-en="Vastu Consultation (home, plot, factory, shop) · Vastu House Maps · Interior Design · Design + Build" data-hi="Vastu Consultation (ghar, plot, factory, dukaan) · Vastu House Maps · Interior Design · Design + Build">Vastu Consultation (ghar, plot, factory, dukaan) · Vastu House Maps · Interior Design · Design + Build</p>
      </div>
      <div className="area-card">
        <h2 data-en="HOW TO BEGIN" data-hi="KAISE SHURU KAREIN">KAISE SHURU KAREIN</h2>
        <p data-en="Send your plot size, facing and area on WhatsApp. You will receive a clear answer on the next step. +91 77107 88800" data-hi="WhatsApp par plot size, facing aur area bhejein. Next step ka clear jawab milega. +91 77107 88800">WhatsApp par plot size, facing aur area bhejein. Next step ka clear jawab milega. +91 77107 88800</p>
      </div>
      <div className="area-card">
        <h2 data-en="AREAS" data-hi="AREAS">AREAS</h2>
        <p data-en="Barnala, Bhadaur, Dhanaula, Tapa, Handiaya, Mehal Kalan, Sanghera, Sehna, Badbar. On-site: Punjab, Haryana, Himachal, Tricity. Online: across India and abroad, including NRIs in Australia, Canada and the UK." data-hi="Barnala, Bhadaur, Dhanaula, Tapa, Handiaya, Mehal Kalan, Sanghera, Sehna, Badbar. On-site: Punjab, Haryana, Himachal, Tricity. Online: India aur abroad, NRI Australia/Canada/UK.">Barnala, Bhadaur, Dhanaula, Tapa, Handiaya, Mehal Kalan, Sanghera, Sehna, Badbar. On-site: Punjab, Haryana, Himachal, Tricity. Online: India aur abroad, NRI Australia/Canada/UK.</p>
      </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2 data-en="Questions and Answers (FAQ)" data-hi="Sawal-Jawab (FAQ)">Sawal-Jawab (FAQ)</h2>
          <div className="faq-list">
        <details><summary><span className="faq-n" aria-hidden="true">01</span><span className="qcol"><span data-en="Will walls have to be demolished?" data-hi="Kya deewar todni padegi?">Kya deewar todni padegi?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="No. Practical remedies come first — room use, placement and colours. Demolition is considered only when no other workable option exists, and only with your consent." data-hi="Nahi. Pehle practical remedies aate hain — room ka use, placement, colours. Tod-phod sirf tab socha jaata hai jab koi doosra workable option na ho, aur wo bhi aapki marzi se.">Nahi. Pehle practical remedies aate hain — room ka use, placement, colours. Tod-phod sirf tab socha jaata hai jab koi doosra workable option na ho, aur wo bhi aapki marzi se.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">02</span><span className="qcol"><span data-en="What is the right time for Vastu in a new home?" data-hi="Naye ghar ke liye Vastu ka best time kab hai?">Naye ghar ke liye Vastu ka best time kab hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Before construction, at the map stage. Placing the entrance, kitchen, bedroom, toilet, washroom etc. correctly in the drawing is easy; correcting a built house is expensive." data-hi="Construction se pehle, map stage par. Drawing mein entrance, kitchen, bedroom, toilet, washroom etc. sahi jagah rakhna aasan hai; bana ghar theek karna mehenga padta hai.">Construction se pehle, map stage par. Drawing mein entrance, kitchen, bedroom, toilet, washroom etc. sahi jagah rakhna aasan hai; bana ghar theek karna mehenga padta hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">03</span><span className="qcol"><span data-en="What should be checked before buying a plot?" data-hi="Plot kharidne se pehle kya check karna chahiye?">Plot kharidne se pehle kya check karna chahiye?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="The facing, shape and entrance pada. These three cannot be changed later, so having them checked before paying the bayana (plot advance) is the wisest step." data-hi="Facing, shape aur entrance pad. Ye teen cheezein baad mein badli nahi ja sakti, is liye bayana (plot ka advance) dene se pehle check karwana sabse samajhdari hai.">Facing, shape aur entrance pad. Ye teen cheezein baad mein badli nahi ja sakti, is liye bayana (plot ka advance) dene se pehle check karwana sabse samajhdari hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">04</span><span className="qcol"><span data-en="My house is already built. Can its Vastu still be corrected?" data-hi="Mera ghar pehle se bana hai, kya ab bhi Vastu theek ho sakta hai?">Mera ghar pehle se bana hai, kya ab bhi Vastu theek ho sakta hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Yes. All 16 directions are measured and you are told what can be corrected without demolition. Most corrections are possible without breaking anything." data-hi="Haan. 16 directions measure karke bataya jaata hai ki kya bina tode theek ho sakta hai. Zyada tar corrections bina tod-phod ke ho jaati hain.">Haan. 16 directions measure karke bataya jaata hai ki kya bina tode theek ho sakta hai. Zyada tar corrections bina tod-phod ke ho jaati hain.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">05</span><span className="qcol"><span data-en="Who conducts the site visit — you personally, or the team?" data-hi="Site visit kaun karta hai, aap khud ya team?">Site visit kaun karta hai, aap khud ya team?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Rajiv Garg conducts every site visit personally, with no junior substitution. That first-hand reading is the foundation of the entire advice." data-hi="Site visit Rajiv Garg khud karte hain, koi junior substitution nahi. Wahi first-hand reading poori advice ki neev hoti hai.">Site visit Rajiv Garg khud karte hain, koi junior substitution nahi. Wahi first-hand reading poori advice ki neev hoti hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">06</span><span className="qcol"><span data-en="How is measurement done — with a phone compass?" data-hi="Measurement kaise hoti hai, phone compass se?">Measurement kaise hoti hai, phone compass se?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="No. Exact direction, dimensions, light, airflow and energy readings are measured with scientific instruments. A phone compass often gives the wrong degree." data-hi="Nahi. Scientific instruments se exact direction, dimensions, light, airflow aur energy readings measure hoti hain. Phone compass aksar galat degree deta hai.">Nahi. Scientific instruments se exact direction, dimensions, light, airflow aur energy readings measure hoti hain. Phone compass aksar galat degree deta hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">07</span><span className="qcol"><span data-en="What needs to be sent for an online consultation?" data-hi="Online consultation mein kya bhejna hota hai?">Online consultation mein kya bhejna hota hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="The plot or house map, the facing, and a few photographs on WhatsApp. You receive the same 16-direction method and the same written report as in a site visit." data-hi="Plot ya house ka map, facing, aur kuch photos WhatsApp par. Wahi 16-direction method aur wahi written report milti hai jo site visit par milti hai.">Plot ya house ka map, facing, aur kuch photos WhatsApp par. Wahi 16-direction method aur wahi written report milti hai jo site visit par milti hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">08</span><span className="qcol"><span data-en="What are the fees?" data-hi="Fees kitni hai?">Fees kitni hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Fees depend on the scope of work, so please send your requirement on WhatsApp first. Transparent fees, no hidden charges." data-hi="Fees kaam ke scope par depend karti hai, is liye pehle WhatsApp par apni requirement bhejein. Transparent fees, koi hidden charge nahi.">Fees kaam ke scope par depend karti hai, is liye pehle WhatsApp par apni requirement bhejein. Transparent fees, koi hidden charge nahi.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">09</span><span className="qcol"><span data-en="Which facing is considered good?" data-hi="Kaun si facing sabse achhi hoti hai?">Kaun si facing sabse achhi hoti hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Every facing can work; the entrance pada must be correct. An entrance built in the wrong pada is the root of most problems." data-hi="Har facing chalti hai, entrance pad sahi hona chahiye. Galat pad par bana entrance hi zyada tar problem ki jad hai.">Har facing chalti hai, entrance pad sahi hona chahiye. Galat pad par bana entrance hi zyada tar problem ki jad hai.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">10</span><span className="qcol"><span data-en="Do you also do Vastu for factories?" data-hi="Factory ka Vastu bhi hota hai?">Factory ka Vastu bhi hota hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Yes. The entrance, office, production area, store, pantry, retiring room, toilet etc. are checked, with solutions that avoid demolition first." data-hi="Haan. Entrance, office, production area, store, pantry, retiring room, toilet etc. check hote hain, pehle bina tod-phod ke solutions ke saath.">Haan. Entrance, office, production area, store, pantry, retiring room, toilet etc. check hote hain, pehle bina tod-phod ke solutions ke saath.</p></div></details>
        <details><summary><span className="faq-n" aria-hidden="true">11</span><span className="qcol"><span data-en="Do you also do Vastu for shops?" data-hi="Dukaan ka Vastu bhi hota hai?">Dukaan ka Vastu bhi hota hai?</span><span className="faq-hint"><span className="h-open" data-en="Tap to open — answer inside ↓" data-hi="Tap karein — jawab andar hai ↓">Tap to open — answer inside ↓</span><span className="h-close" data-en="Tap to close ↑" data-hi="Band karne ke liye tap karein ↑">Tap to close ↑</span></span></span><span className="pm">+</span></summary><span className="faq-peek" aria-hidden="true"></span><div className="ans"><p data-en="Yes. The entrance, display area, billing counter, store, toilet etc. are checked, along with customer flow." data-hi="Haan. Entrance, display area, billing counter, store, toilet etc. check hote hain, customer flow ke saath.">Haan. Entrance, display area, billing counter, store, toilet etc. check hote hain, customer flow ke saath.</p></div></details>
          </div>
          <div className="note-box"><span data-en="Did not find your question here? Ask directly on WhatsApp: +91 77107 88800. Questions that come up repeatedly will keep being added to this page." data-hi="Apna sawal yahan nahi mila? WhatsApp par seedha pooch lein: +91 77107 88800. Jo sawal baar-baar aayenge, wo is page mein judte rahenge.">Apna sawal yahan nahi mila? WhatsApp par seedha pooch lein: +91 77107 88800. Jo sawal baar-baar aayenge, wo is page mein judte rahenge.</span> <a href="https://wa.me/917710788800" target="_blank" rel="noopener">WhatsApp +91 77107 88800</a></div>
        </div>
      </section>
    </>
  );
}
