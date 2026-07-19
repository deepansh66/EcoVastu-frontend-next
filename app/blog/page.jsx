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

            Practical articles on Vastu,
            Architecture &
            Interior Design.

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

      {/* ===========================
          BLOG LIST
      =========================== */}

      <section className="blog-list">

        {/* BLOG CARD 1 */}

        <div className="blog-card">

          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
            alt="Vastu Consultant Punjab"
            width={500}
            height={300}
          />

          <div>

            <span className="blog-date">

              May 25, 2026 • 6 min read

            </span>

            <h2>

              Vastu Consultant Punjab

            </h2>

            <p>

              Learn five important things
              before hiring a Vastu consultant.

            </p>

            <a href="#vastu-consultant">

              Read Article ↓

            </a>

          </div>

        </div>

        {/* BLOG CARD 2 */}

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

              Is a south-facing house really
              bad? Learn the myths, facts
              and professional assessment.

            </p>

            <a href="#south-facing">

              Read Article ↓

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
      Vastu Consultant Punjab – Professional Consultation Checklist
    </h2>

    <div className="blog-meta">

      <span>📅 May 25, 2026</span>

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
          Why Choosing the Right Consultant Matters
        </a>
      </li>

      <li>
        <a href="#point1">
          1. Site Visit
        </a>
      </li>

      <li>
        <a href="#point2">
          2. Architectural Background
        </a>
      </li>

      <li>
        <a href="#point3">
          3. Written Report
        </a>
      </li>

      <li>
        <a href="#point4">
          4. Demolition Recommendations
        </a>
      </li>

      <li>
        <a href="#point5">
          5. Senior Expert Involvement
        </a>
      </li>

    </ul>

  </div>

  <section id="importance">

    <p className="lead">

      Today, almost every city in Punjab has several Vastu consultants.
      Some offer online consultations, some work through referrals,
      while others provide advice over a simple phone call.

    </p>

    <p>

      However, building a home is usually a once-in-a-lifetime
      investment. A single planning mistake can lead to unnecessary
      expenses, redesign work and years of inconvenience.

    </p>

    <blockquote>

      Choosing the right Vastu consultant is not just about following
      traditional principles—it is about making informed decisions
      before construction begins.

    </blockquote>


  </section>
  <section id="point1">

    <h3>

      1. Does the Consultant Conduct a Site Visit?

    </h3>

    <p>

      A professional consultation should begin with a proper
      understanding of the property itself.

    </p>

    <p>

      During a site visit, factors such as orientation,
      surroundings, natural light,
      neighbouring structures,
      access roads and site conditions
      can be evaluated before
      recommendations are made.

    </p>

    <div className="highlight-box">

      A recommendation given without
      understanding the actual property
      is often incomplete.

    </div>

  </section>

  <section id="point2">

    <h3>

      2. Does the Consultant Understand Architecture?

    </h3>

    <p>

      Vastu and Architecture should complement
      each other.

    </p>

    <p>

      A consultant who understands
      planning, circulation,
      ventilation,
      daylight and functionality
      can recommend practical solutions
      instead of unrealistic changes.

    </p>

    <p>

      The objective should always be to
      create a home that is both
      comfortable and functional.

    </p>

  </section>

  <section id="point3">

    <h3>

      3. Do You Receive a Written Report?

    </h3>

    <p>

      Every recommendation should be
      properly documented.

    </p>

    <p>

      A written report provides
      clarity for homeowners,
      architects and contractors.

    </p>

    <p>

      It also prevents confusion during
      the construction process.

    </p>

  </section>

  <section id="point4">

    <h3>

      4. Does Every Recommendation End with Demolition?

    </h3>

    <p>

      Good planning reduces the need
      for unnecessary reconstruction.

    </p>

    <p>

      Practical recommendations should
      aim to improve the property while
      respecting the client's budget,
      timeline and existing conditions.

    </p>

  </section>

  <section id="point5">

    <h3>

      5. Is the Senior Expert Personally Involved?

    </h3>

    <p>

      Experience plays an important role
      in analysing properties
      and recommending practical solutions.

    </p>

    <p>

      Ensure that the consultation is
      handled by the experienced consultant
      rather than being delegated entirely
      to junior staff.

    </p>

  </section>

  <section>

    <h2>

      Final Thoughts

    </h2>

    <p>

      Selecting the right Vastu consultant
      should never be based only on
      advertisements or social media popularity.

    </p>

    <p>

      A thoughtful consultation combines
      Vastu principles,
      architectural planning,
      functionality and
      long-term practicality.

    </p>

  </section>

  <div className="blog-button-wrapper">

    <Link
      href="https://wa.me/917710788800"
      target="_blank"
      className="blog-button"
    >

      Book Consultation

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
      South Facing House Vastu – Myths, Facts & Practical Guide
    </h2>

    <div className="blog-meta">

      <span>📅 July 15, 2026</span>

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

    <h3>Table of Contents</h3>

    <ul>

      <li>
        <a href="#intro">
          Introduction
        </a>
      </li>

      <li>
        <a href="#myth">
          Is South Facing Really Bad?
        </a>
      </li>

      <li>
        <a href="#fear">
          Why People Fear South Facing Houses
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

      One of the most common questions people ask before buying
      a property is:

    </p>

    <blockquote>

      "The house is south facing.
      Should we reject it?"

    </blockquote>

    <p>

      This question has influenced countless property decisions.
      Many buyers immediately reject a home simply because of its
      direction without evaluating the property's planning,
      ventilation, natural light or overall functionality.

    </p>

    <p>

      But is the direction alone enough to decide whether a house
      is suitable for your family?

    </p>

  </section>

  <section id="myth">

    <h3>

      Is a South Facing House Really Bad?

    </h3>

    <p>

      The short answer is <strong>No.</strong>

    </p>

    <p>

      A south-facing house is neither automatically good nor
      automatically bad.

    </p>

    <p>

      The actual living experience depends on multiple factors,
      including planning,
      room arrangement,
      natural light,
      ventilation,
      shading,
      surrounding environment
      and how the space is used.

    </p>

    <div className="highlight-box">

      Direction is only one observation.
      It should never become the final verdict.

    </div>

  </section>

  <section id="fear">

    <h3>

      Why Do People Fear South Facing Homes?

    </h3>

    <p>

      Buying a home is one of the biggest financial decisions
      most families ever make.

    </p>

    <p>

      Because of that,
      people naturally look for certainty.

    </p>

    <p>

      When someone says,

    </p>

    <blockquote>

      "Never buy a south-facing house."

    </blockquote>

    <p>

      it sounds like a simple rule.

      Unfortunately,
      property planning is rarely that simple.

    </p>

    <p>

      Good homes are created by thoughtful planning,
      not by a single compass reading.

    </p>

  </section>

  <section id="framework">

    <h2>

      The EcoVastu Observation Framework

    </h2>

    <p>

      Instead of judging a property by direction alone,
      we recommend evaluating every property through four
      important observations.

    </p>

    <div className="framework-grid">

      <div className="framework-card">

        <h4>Orientation</h4>

        <p>

          Understand the exact direction,
          surrounding context and sunlight exposure.

        </p>

      </div>

      <div className="framework-card">

        <h4>Layout</h4>

        <p>

          Study room arrangement,
          circulation,
          usability
          and planning efficiency.

        </p>

      </div>

      <div className="framework-card">

        <h4>Environment</h4>

        <p>

          Observe ventilation,
          heat behaviour,
          natural light
          and shading.

        </p>

      </div>

      <div className="framework-card">

        <h4>Lifestyle</h4>

        <p>

          Every family has different priorities.

          A home should support the people
          who live in it.

        </p>

      </div>

    </div>

  </section>
  <section id="plot-flat">

  <h2>

    Every Property Requires a Different Assessment

  </h2>

  <p>

    One of the biggest misconceptions about Vastu
    is assuming that every south-facing property
    should be evaluated in exactly the same way.

  </p>

  <p>

    In reality, the assessment changes depending
    on whether you are buying an empty plot,
    an apartment,
    or already living in an existing house.

  </p>

  <div className="comparison-grid">

    <div className="comparison-card">

      <h3>

        Empty Plot

      </h3>

      <p>

        An empty plot offers maximum flexibility.

        Room placement,
        windows,
        ventilation,
        shading
        and circulation
        can all be planned from the beginning.

      </p>

      <p>

        This makes early planning the most
        valuable stage of the entire project.

      </p>

    </div>

    <div className="comparison-card">

      <h3>

        Apartment

      </h3>

      <p>

        In an apartment,
        the structure,
        orientation
        and external walls are already fixed.

      </p>

      <p>

        Instead of changing the building,
        the focus shifts toward
        room planning,
        daylight,
        airflow,
        furniture layout
        and daily usability.

      </p>

    </div>

    <div className="comparison-card">

      <h3>

        Existing House

      </h3>

      <p>

        A completed house should not automatically
        be considered impossible to improve.

      </p>

      <p>

        Better ventilation,
        external shading,
        functional space planning
        and practical interior modifications
        can significantly improve
        everyday comfort.

      </p>

    </div>

  </div>

</section>

{/* ===========================================
    TWO SOUTH FACING HOUSES
=========================================== */}

<section>

  <h2>

    Two South-Facing Houses.
    Same Direction.
    Completely Different Experience.

  </h2>

  <p>

    Imagine two houses standing
    on the same street.

  </p>

  <p>

    Both are south facing.

    Both have almost identical budgets.

    Both belong to families
    with similar lifestyles.

  </p>

  <p>

    If direction alone determined everything,
    both homes should provide
    exactly the same living experience.

  </p>

  <blockquote>

    But that rarely happens.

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
        Balanced daylight
      </li>

      <li>
        Cross ventilation
      </li>

      <li>
        Comfortable bedrooms
      </li>

      <li>
        Reduced afternoon heat
      </li>

    </ul>

    <p>

      The family simply experiences
      a comfortable home.

    </p>

  </div>

  <div className="house-card">

    <h3>

      House B

    </h3>

    <ul>

      <li>
        Large exposed glass windows
      </li>

      <li>
        No external shading
      </li>

      <li>
        Poor airflow
      </li>

      <li>
        Excessive afternoon heat
      </li>

      <li>
        Heavy dependence on air-conditioning
      </li>

    </ul>

    <p>

      Eventually people blame
      the direction,

      while the real issue
      is poor planning.

    </p>

  </div>

</section>

<div className="highlight-box">

  Direction was the same.

  Design created the difference.

</div>

{/* ===========================================
    BUILDING SCIENCE
=========================================== */}

<section id="science">

  <h2>

    What Does Building Science Say?

  </h2>

  <p>

    Architects never evaluate a property
    by direction alone.

  </p>

  <p>

    They also study

  </p>

  <ul className="blog-list-items">

    <li>
      Sun movement
    </li>

    <li>
      Heat gain
    </li>

    <li>
      Natural ventilation
    </li>

    <li>
      Daylight
    </li>

    <li>
      Window placement
    </li>

    <li>
      Balcony design
    </li>

    <li>
      External shading
    </li>

  </ul>

  <p>

    Comfortable homes are created
    when planning works together
    with the surrounding environment.

  </p>

</section>

<section>

  <h2>

    Traditional Vastu and Modern Architecture

  </h2>

  <p>

    Traditional Indian homes
    often included courtyards,
    verandahs,
    thick walls,
    jaalis
    and deep overhangs.

  </p>

  <p>

    These weren't merely aesthetic choices.

    They were intelligent responses
    to climate,
    airflow
    and sunlight.

  </p>

  <blockquote>

    Modern architecture
    and traditional Vastu
    often agree on one important principle—

    comfortable living begins
    with understanding
    the environment.

  </blockquote>

</section>

<section id="checklist">

  <h2>

    Practical Checklist Before Buying a South-Facing Property

  </h2>

  <p>

    Instead of making a decision based solely on
    direction, use this practical checklist during
    every property visit.

  </p>

  <div className="checklist">

    <div className="check-item">

      <span>✓</span>

      <p>

        Verify the property's exact orientation instead
        of relying on assumptions.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Observe natural light throughout the day.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Check whether cross ventilation is available.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Examine balconies, projections and external
        shading.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Understand how each room will actually be used.

      </p>

    </div>

    <div className="check-item">

      <span>✓</span>

      <p>

        Consider your family's lifestyle before making
        the final decision.

      </p>

    </div>

  </div>

</section>

{/* ===========================================
    COMMON MISTAKES
=========================================== */}

<section>

  <h2>

    Common Mistakes Buyers Make

  </h2>

  <div className="mistake-card">

    <h3>

      Mistake 1

    </h3>

    <p>

      Judging the entire property solely by its
      direction while ignoring planning and design.

    </p>

  </div>

  <div className="mistake-card">

    <h3>

      Mistake 2

    </h3>

    <p>

      Trusting generic internet advice without
      considering the property's actual conditions.

    </p>

  </div>

  <div className="mistake-card">

    <h3>

      Mistake 3

    </h3>

    <p>

      Looking only at the compass instead of
      observing ventilation, sunlight and usability.

    </p>

  </div>

  <div className="mistake-card">

    <h3>

      Mistake 4

    </h3>

    <p>

      Assuming that one rule applies equally to
      every family and every property.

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

    A south-facing house should never be accepted
    blindly, nor rejected blindly.

  </p>

  <p>

    Good decisions come from understanding how a
    property behaves rather than focusing on a single
    observation.

  </p>

  <blockquote>

    Direction is an observation.

    Planning creates experience.

  </blockquote>

  <p>

    Every property has its own strengths,
    limitations and opportunities.

    The goal is to evaluate them carefully before
    making one of life's biggest investments.

  </p>

</section>

{/* ===========================================
    CALL TO ACTION
=========================================== */}

<section className="blog-cta">

  <h2>

    Need Professional Guidance?

  </h2>

  <p>

    Whether you're buying a plot,
    evaluating an apartment,
    or planning your dream home,
    a systematic assessment can help you make
    informed decisions with confidence.

  </p>

  <div className="cta-buttons">

    <Link
      href="https://wa.me/917710788800"
      target="_blank"
      className="blog-button"
    >

      WhatsApp Consultation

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