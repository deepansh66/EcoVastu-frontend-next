import Image from "next/image";
import Link from "next/link";
import "@/styles/blog/Blog.css";

/* ===========================
   SEO Metadata
=========================== */

export const metadata = {
  title: "EcoVastu Spaces Blog | Vastu, Architecture & Interior Design",
  description:
    "Explore professional blogs on Vastu Shastra, Architecture and Interior Design by EcoVastu Spaces.",
  keywords: [
    "Vastu",
    "Vastu Consultant",
    "South Facing House",
    "Architecture",
    "Interior Design",
    "EcoVastu Spaces",
  ],

  alternates: {
    canonical: "https://eco-vastu-frontend-next.vercel.app/blog",
  },

  openGraph: {
    title: "EcoVastu Spaces Blog",
    description:
      "Professional articles on Vastu, Architecture & Interior Design.",

    url: "https://eco-vastu-frontend-next.vercel.app/blog",

    siteName: "EcoVastu Spaces",

    images: [
      {
        url: "/blog/blog-cover.jpg",
        width: 1200,
        height: 630,
      },
    ],

    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "EcoVastu Spaces Blog",
    description:
      "Professional Vastu & Architecture Articles",
    images: ["/blog/blog-cover.jpg"],
  },
};

/* ===========================
   Blog Schema
=========================== */

const jsonLd = {
  "@context": "https://schema.org",

  "@type": "Blog",

  name: "EcoVastu Spaces Blog",

  url: "https://ecovastuspaces.com/blog",

  publisher: {

    "@type": "Organization",

    name: "EcoVastu Spaces",

    logo: {

      "@type": "ImageObject",

      url: "https://ecovastuspaces.com/logo/logo.png",

    },

  },

};

/* ===========================
   Component
=========================== */

export default function BlogPage() {

  return (

    <main className="blog-page">

      {/* JSON Schema */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

{/* Hero */}

<section className="blog-hero">

  <Image
    src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2070&auto=format&fit=crop"
    alt="EcoVastu Blog"
    fill
    priority
    className="blog-hero-image"
  />

  <div className="blog-overlay">

    <span>
      Knowledge Hub
    </span>

    <h1>
      EcoVastu Spaces Blog
    </h1>

    <p>
      Vastu, Architecture aur Interior Design se jude practical aur
      professional articles.
    </p>

  </div>

</section>

{/* Breadcrumb */}

<nav className="breadcrumb">

  <Link href="/">
    Home
  </Link>

  <span>/</span>

  <span>
    Blog
  </span>

</nav>

{/* BLOG LIST */}

<section className="blog-list">

  <div className="blog-card">

    <Image
      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
      alt="Vastu Consultant Punjab"
      width={500}
      height={300}
    />

    <div>

      <span className="blog-date">
        25 May 2026 • 6 min read
      </span>

      <h2>
        Punjab Mein Vastu Consultant Kaise Chune?
      </h2>

      <p>
        Professional Vastu Consultant hire karne se pehle dhyan rakhne
        wali 5 important baatein.
      </p>

      <a href="#vastu-consultant">
        Article Padhein ↓
      </a>

    </div>

  </div>

  <div className="blog-card">

    <Image
      src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop"
      alt="South Facing House Vastu"
      width={500}
      height={300}
    />

    <div>

      <span className="blog-date">
        July 2026 • 10 min read
      </span>

      <h2>
        South Facing House Vastu
      </h2>

      <p>
        Kya South Facing House sach mein bura hota hai?
        Myths, facts aur practical assessment samjhiye.
      </p>

      <a href="#south-facing">
        Article Padhein ↓
      </a>

    </div>

  </div>

</section>

{/* ===========================
BLOG ARTICLE 1
=========================== */}

<article
  id="vastu-consultant"
  className="blog-content"
>

<header className="single-blog-header">

  <span className="blog-category">
    Vastu Consultation
  </span>

  <h2>
    Punjab Mein Professional Vastu Consultant Chunne Ki Complete Checklist
  </h2>

  <div className="blog-meta">

    <span>📅 25 May 2026</span>

    <span>⏱ 6 min read</span>

    <span>🔄 Updated July 2026</span>

  </div>

  <Image
    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
    alt="Professional Vastu Consultant in Punjab"
    width={1200}
    height={650}
    className="blog-feature-image"
  />

</header>

<div className="table-of-contents">

  <h3>
    Table of Contents
  </h3>

  <ul>

    <li>
      <a href="#importance">
        Sahi Consultant Chunana Kyu Zaroori Hai?
      </a>
    </li>

    <li>
      <a href="#point1">
        1. Site Visit
      </a>
    </li>

    <li>
      <a href="#point2">
        2. Architecture Ki Knowledge
      </a>
    </li>

    <li>
      <a href="#point3">
        3. Written Report
      </a>
    </li>

    <li>
      <a href="#point4">
        4. Kya Har Solution Mein Tod-Phod Zaroori Hai?
      </a>
    </li>

    <li>
      <a href="#point5">
        5. Senior Expert Khud Consultation Karte Hain?
      </a>
    </li>

  </ul>

</div>

<section id="importance">

  <p className="lead">

    Aaj Punjab ke lagbhag har shehar mein kai Vastu Consultants available
    hain. Kuch online consultation dete hain, kuch referral ke through
    kaam karte hain aur kuch sirf phone par hi advice de dete hain.

  </p>

  <p>

    Lekin ghar banana ya property kharidna zindagi ke sabse bade
    investments mein se ek hota hai. Planning mein ek chhoti si galti bhi
    future mein extra kharcha, redesign aur unnecessary pareshani ka
    kaaran ban sakti hai.

  </p>

  <blockquote>

    Sahi Vastu Consultant chunna sirf traditional principles follow
    karna nahi hai. Yeh construction shuru hone se pehle soch samajhkar
    sahi decision lena hai.

  </blockquote>

</section>

<section id="point1">

  <h3>

    1. Kya Consultant Site Visit Karte Hain?

  </h3>

  <p>

    Professional consultation ki shuruaat property ko achhi tarah samajhne
    se honi chahiye.

  </p>

  <p>

    Site visit ke dauran property ki direction, surroundings, natural
    light, neighbouring buildings, access road aur overall site condition
    ko observe karke hi recommendation deni chahiye.

  </p>

  <div className="highlight-box">

    Property ko dekhe bina di gayi recommendation aksar incomplete hoti
    hai.

  </div>

</section>

<section id="point2">

  <h3>

    2. Kya Consultant Architecture Samajhte Hain?

  </h3>

  <p>

    Vastu aur Architecture ek dusre ke complementary hone chahiye.

  </p>

  <p>

    Jo consultant planning, circulation, ventilation, daylight aur
    functionality samajhta hai, woh practical solutions de sakta hai
    bina unrealistic changes suggest kiye.

  </p>

  <p>

    Hamara objective hamesha aisa ghar banana hona chahiye jo comfortable,
    functional aur practical ho.

  </p>

</section>

<section id="point3">

  <h3>

    3. Kya Aapko Written Report Milti Hai?

  </h3>

  <p>

    Har recommendation proper documentation ke saath honi chahiye.

  </p>

  <p>

    Written report homeowners, architects aur contractors ke liye clear
    guidance provide karti hai.

  </p>

  <p>

    Isse construction ke dauran confusion bhi kam hota hai.

  </p>

</section>

<section id="point4">

  <h3>

    4. Kya Har Recommendation Mein Tod-Phod Hi Solution Hai?

  </h3>

  <p>

    Achhi planning unnecessary reconstruction ki need ko kam karti hai.

  </p>

  <p>

    Practical recommendations ka purpose property ko improve karna hona
    chahiye, client ke budget, timeline aur existing conditions ko dhyan
    mein rakhte hue.

  </p>

</section>

<section id="point5">

  <h3>

    5. Kya Senior Expert Khud Consultation Karte Hain?

  </h3>

  <p>

    Experience property analyse karne aur practical solutions dene mein
    bahut important role play karta hai.

  </p>

  <p>

    Hamesha ensure karein ki consultation experienced consultant khud
    handle kare, sirf junior staff ke through na ho.

  </p>

</section>

<section>

  <h2>

    Final Thoughts

  </h2>

  <p>

    Sirf advertisements ya social media popularity dekhkar Vastu
    Consultant choose nahi karna chahiye.

  </p>

  <p>

    Ek achhi consultation mein Vastu principles, architectural planning,
    functionality aur long-term practicality ka balance hona zaroori hai.

  </p>

</section>

<div className="blog-button-wrapper">

  <Link
    href="https://wa.me/917710788800"
    target="_blank"
    className="blog-button"
  >

    Consultation Book Karein

  </Link>

</div>

</article>

      {/* ===========================
          BLOG ARTICLE 2
      =========================== */}

      <article
  id="south-facing"
  className="blog-content"
>

<header className="single-blog-header">

  <span className="blog-category">
    Vastu Planning
  </span>

  <h2>
    South Facing House Vastu – Myths, Facts aur Practical Guide
  </h2>

  <div className="blog-meta">

    <span>📅 15 July 2026</span>

    <span>⏱ 12 min read</span>

    <span>🔄 Updated July 2026</span>

  </div>

  <Image
    src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop"
    alt="South Facing House Vastu"
    width={1200}
    height={650}
    className="blog-feature-image"
  />

</header>

<div className="table-of-contents">

  <h3>
    Table of Contents
  </h3>

  <ul>

    <li>
      <a href="#intro">
        Introduction
      </a>
    </li>

    <li>
      <a href="#myth">
        Kya South Facing House Sach Mein Bura Hai?
      </a>
    </li>

    <li>
      <a href="#fear">
        Log South Facing Ghar Se Kyun Darte Hain?
      </a>
    </li>

    <li>
      <a href="#framework">
        EcoVastu Observation Framework
      </a>
    </li>

    <li>
      <a href="#plot-flat">
        Plot vs Flat vs Existing Home
      </a>
    </li>

    <li>
      <a href="#science">
        Building Science & Vastu
      </a>
    </li>

    <li>
      <a href="#checklist">
        Practical Checklist
      </a>
    </li>

    <li>
      <a href="#conclusion">
        Final Thoughts
      </a>
    </li>

  </ul>

</div>

<section id="intro">

  <p className="lead">

    Property kharidne se pehle sabse common sawaalon mein se ek hota hai:

  </p>

  <blockquote>

    "Ghar South Facing hai.
    Kya humein ise reject kar dena chahiye?"

  </blockquote>

  <p>

    Ye ek aisa sawaal hai jisne hazaaron property decisions ko influence
    kiya hai. Bahut se log sirf direction dekhkar hi ghar ko reject kar
    dete hain, bina uski planning, ventilation, natural light ya overall
    functionality ko evaluate kiye.

  </p>

  <p>

    Lekin kya sirf direction hi decide kar sakti hai ki koi ghar aapke
    parivaar ke liye sahi hai ya nahi?

  </p>

</section>

<section id="myth">

  <h3>

    Kya South Facing House Sach Mein Bura Hota Hai?

  </h3>

  <p>

    Iska seedha jawab hai
    <strong> Nahi.</strong>

  </p>

  <p>

    South Facing House na to automatically accha hota hai aur na hi
    automatically bura.

  </p>

  <p>

    Ghar mein rehne ka actual experience kai factors par depend karta hai,
    jaise planning, room arrangement, natural light, ventilation,
    shading, surrounding environment aur available space ka practical use.

  </p>

  <div className="highlight-box">

    Direction sirf ek observation hai.

    Isi ke basis par final decision kabhi nahi lena chahiye.

  </div>

</section>

<section id="fear">

  <h3>

    Log South Facing Ghar Se Kyun Darte Hain?

  </h3>

  <p>

    Ghar kharidna zindagi ke sabse bade financial decisions mein se ek
    hota hai.

  </p>

  <p>

    Isi wajah se har family naturally certainty aur confidence chahti hai.

  </p>

  <p>

    Jab koi kehta hai,

  </p>

  <blockquote>

    "Kabhi bhi South Facing House mat kharidna."

  </blockquote>

  <p>

    To ye ek simple aur easy rule lagta hai.

    Lekin reality mein property planning itni simple nahi hoti.

  </p>

  <p>

    Achhe ghar sirf compass ki direction se nahi bante.

    Unki quality thoughtful planning, proper ventilation,
    natural light aur practical design par depend karti hai.

  </p>

</section>

  <section id="framework">

  <h2>

    EcoVastu Observation Framework

  </h2>

  <p>

    Sirf direction dekhkar kisi property ka decision lena sahi approach
    nahi hai.

    EcoVastu Spaces mein hum har property ko chaar important observations
    ke basis par evaluate karte hain.

  </p>

  <div className="framework-grid">

    <div className="framework-card">

      <h4>

        Orientation

      </h4>

      <p>

        Property ki exact direction, surrounding environment aur sunlight
        exposure ko dhyan se observe kiya jata hai.

      </p>

    </div>

    <div className="framework-card">

      <h4>

        Layout

      </h4>

      <p>

        Room planning, circulation, usability aur space efficiency ko
        analyse kiya jata hai taaki ghar practical aur comfortable ban
        sake.

      </p>

    </div>

    <div className="framework-card">

      <h4>

        Environment

      </h4>

      <p>

        Natural ventilation, heat behaviour, daylight aur external
        shading ko evaluate kiya jata hai.

      </p>

    </div>

    <div className="framework-card">

      <h4>

        Lifestyle

      </h4>

      <p>

        Har family ki lifestyle aur priorities alag hoti hain.

        Ghar ka design un logon ke hisaab se hona chahiye jo usmein
        rahenge.

      </p>

    </div>

  </div>

</section>

<section id="plot-flat">

  <h2>

    Har Property Ka Assessment Alag Hota Hai

  </h2>

  <p>

    Vastu se judi sabse badi misconceptions mein se ek ye hai ki har
    South Facing property ko ek hi rule se evaluate kiya ja sakta hai.

  </p>

  <p>

    Reality mein assessment is baat par depend karta hai ki aap ek khaali
    plot kharid rahe hain, apartment dekh rahe hain ya pehle se bane hue
    ghar mein reh rahe hain.

  </p>

  <div className="comparison-grid">

    <div className="comparison-card">

      <h3>

        Empty Plot

      </h3>

      <p>

        Khaali plot sabse zyada flexibility deta hai.

        Room placement, windows, ventilation, shading aur circulation ko
        shuruaat se hi sahi tarah plan kiya ja sakta hai.

      </p>

      <p>

        Isi wajah se planning stage poore project ka sabse valuable phase
        hota hai.

      </p>

    </div>

    <div className="comparison-card">

      <h3>

        Apartment

      </h3>

      <p>

        Apartment mein structure, orientation aur external walls pehle se
        fixed hote hain.

      </p>

      <p>

        Isliye building badalne ke bajay focus room planning, furniture
        layout, natural light, airflow aur daily usability par hona
        chahiye.

      </p>

    </div>

    <div className="comparison-card">

      <h3>

        Existing House

      </h3>

      <p>

        Agar ghar pehle se bana hua hai to iska matlab ye nahi ki usmein
        improvement nahi ho sakti.

      </p>

      <p>

        Better ventilation, external shading, smart interior planning aur
        practical modifications se ghar ka comfort kaafi improve kiya ja
        sakta hai.

      </p>

    </div>

  </div>

</section>

<section>

  <h2>

    Do South Facing Ghar.
    Same Direction.
    Lekin Bilkul Alag Experience.

  </h2>

  <p>

    Sochiye ek hi street par do ghar bane hue hain.

  </p>

  <p>

    Dono South Facing hain.

    Dono ka budget lagbhag same hai.

    Dono mein similar lifestyle wali families rehti hain.

  </p>

  <p>

    Agar sirf direction hi sab kuch decide karti, to dono gharon ka
    living experience bhi bilkul same hona chahiye tha.

  </p>

  <blockquote>

    Lekin asal zindagi mein aisa bahut kam hota hai.

  </blockquote>

</section>

<section className="house-comparison">

  <div className="house-card">

    <h3>

      House A

    </h3>

    <ul>

      <li>

        Proper shading

      </li>

      <li>

        Balanced natural daylight

      </li>

      <li>

        Cross ventilation

      </li>

      <li>

        Comfortable bedrooms

      </li>

      <li>

        Afternoon heat ka kam effect

      </li>

    </ul>

    <p>

      Is ghar mein family ek comfortable aur healthy environment enjoy
      karti hai.

    </p>

  </div>

  <div className="house-card">

    <h3>

      House B

    </h3>

    <ul>

      <li>

        Bade exposed glass windows

      </li>

      <li>

        External shading nahi hai

      </li>

      <li>

        Poor airflow

      </li>

      <li>

        Excessive afternoon heat

      </li>

      <li>

        Air conditioner par zyada dependence

      </li>

    </ul>

    <p>

      Aakhir mein log direction ko blame kar dete hain,

      jabki asli problem planning aur design ki hoti hai.

    </p>

  </div>

</section>

<div className="highlight-box">

  Direction dono gharon ki same thi.

  Difference achhi planning aur design ne create kiya.

</div>

<section id="science">

  <h2>

    Building Science Kya Kehti Hai?

  </h2>

  <p>

    Professional architects kabhi bhi kisi property ko sirf direction ke
    basis par evaluate nahi karte.

  </p>

  <p>

    Woh in important factors ko bhi analyse karte hain:

  </p>

  <ul className="blog-list-items">

    <li>Sun movement</li>

    <li>Heat gain</li>

    <li>Natural ventilation</li>

    <li>Daylight</li>

    <li>Window placement</li>

    <li>Balcony design</li>

    <li>External shading</li>

  </ul>

  <p>

    Comfortable aur energy-efficient homes tab bante hain jab planning
    surrounding environment ke saath balance mein ho.

  </p>

</section>

<section>

  <h2>

    Traditional Vastu Aur Modern Architecture

  </h2>

  <p>

    Purane Indian homes mein courtyard, verandah, moti deewarein,
    jaaliyan aur deep overhangs commonly use kiye jaate the.

  </p>

  <p>

    Ye sirf decoration ke liye nahi hote the.

    Inka purpose climate, airflow aur sunlight ko intelligently manage
    karna hota tha.

  </p>

  <blockquote>

    Modern Architecture aur Traditional Vastu dono ek important baat par
    agree karte hain—

    Comfortable living ki shuruaat apne environment ko samajhne se hoti
    hai.

  </blockquote>

</section>

<section id="checklist">

  <h2>

    South Facing Property Kharidne Se Pehle Practical Checklist

  </h2>

  <p>

    Sirf direction dekhkar decision lene ke bajay, jab bhi koi property
    visit karein to is practical checklist ko zaroor follow karein.

  </p>

  <div className="checklist">

    <div className="check-item">

      <span>✓</span>

      <p>

        Assumption par bharosa karne ke bajay property ki exact direction
        verify karein.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Din bhar natural light kis tarah aati hai, isse observe karein.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Check karein ki ghar mein proper cross ventilation available hai
        ya nahi.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Balcony, projections aur external shading ko dhyan se evaluate
        karein.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Har room ka actual use kya hoga, iske baare mein pehle se planning
        karein.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Final decision lene se pehle apni family ki lifestyle aur future
        requirements ko bhi consider karein.

      </p>

    </div>

  </div>

</section>

{/* ===========================================
    COMMON MISTAKES
=========================================== */}

<section>

  <h2>

    Buyers Ki Common Mistakes

  </h2>

  <div className="mistake-card">

    <h3>

      Mistake 1

    </h3>

    <p>

      Sirf direction dekhkar poori property ko judge kar lena aur planning,
      ventilation aur design ko ignore kar dena.

    </p>

  </div>

  <div className="mistake-card">

    <h3>

      Mistake 2

    </h3>

    <p>

      Internet ya social media par mili generic advice par blindly bharosa
      kar lena bina property ki actual condition samjhe.

    </p>

  </div>

  <div className="mistake-card">

    <h3>

      Mistake 3

    </h3>

    <p>

      Sirf compass ki direction dekhna aur natural light, airflow aur
      usability ko ignore kar dena.

    </p>

  </div>

  <div className="mistake-card">

    <h3>

      Mistake 4

    </h3>

    <p>

      Ye maan lena ki ek hi Vastu rule har family aur har property par
      equally apply hota hai.

    </p>

  </div>

</section>

{/* ===========================================
    CONCLUSION
=========================================== */}

<section id="conclusion">

  <h2>

    Final Thoughts

  </h2>

  <p>

    South Facing House ko na bina soche accept karna chahiye aur na hi
    bina samjhe reject karna chahiye.

  </p>

  <p>

    Sahi decision tabhi liya ja sakta hai jab hum sirf direction par focus
    karne ke bajay poori property ki planning, design aur performance ko
    samjhein.

  </p>

  <blockquote>

    Direction sirf ek observation hai.

    Achha living experience thoughtful planning se banta hai.

  </blockquote>

  <p>

    Har property ki apni strengths, limitations aur opportunities hoti
    hain.

    Isliye life ke sabse bade investment se pehle har aspect ko dhyan se
    evaluate karna bahut zaroori hai.

  </p>

</section>

{/* ===========================================
    CALL TO ACTION
=========================================== */}

<section className="blog-cta">

  <h2>

    Professional Guidance Chahiye?

  </h2>

  <p>

    Chahe aap plot kharid rahe ho, apartment evaluate kar rahe ho ya apne
    dream home ki planning kar rahe ho, ek systematic assessment aapko
    confidence ke saath sahi decision lene mein madad karta hai.

  </p>

  <div className="cta-buttons">

    <Link
      href="https://wa.me/917710788800"
      target="_blank"
      className="blog-button"
    >

      WhatsApp Par Consultation Karein

    </Link>

    {/* <Link
      href="/appointment"
      className="blog-button secondary-button"
    >

      Book Appointment

    </Link> */}

  </div>

</section>

      </article>

    </main>

  );

}