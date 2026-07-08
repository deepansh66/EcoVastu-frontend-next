import Image from "next/image";
import Link from "next/link";
import "@/styles/blog/Blog.css";

export const metadata = {
  title: "Vastu Consultant Punjab | Professional Consultation Checklist",
  description:
    "Learn how to choose the right Vastu consultant in Punjab. Discover the 5 essential things to check before hiring a Vastu expert.",
  keywords: [
    "Vastu Consultant Punjab",
    "Vastu Expert Punjab",
    "EcoVastu Spaces",
    "Home Vastu",
    "Architecture",
    "Interior Design",
  ],
};

export default function BlogPage() {
  return (
    <main className="blog-page">

      {/* HERO */}

      <section className="blog-hero-section">

        <Image
          src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2070&auto=format&fit=crop"
          alt="Professional Vastu Consultation"
          fill
          priority
          className="blog-hero-image"
        />

        <div className="blog-overlay">

          <span className="blog-category">
            Vastu Consultation
          </span>

          <h1>
            Vastu Consultant Punjab —
            Professional Consultation Checklist
          </h1>

          <div className="blog-meta">

            <span>EcoVastu Spaces</span>

            <span>May 25, 2026</span>

            <span>6 Min Read</span>

          </div>

        </div>

      </section>

      {/* CONTENT */}

      <article className="blog-content">

        <p>
          Today in Punjab, you can find a Vastu consultant in almost every
          other city. Some work online, some come through referrals, and
          some give advice over a phone call alone.
        </p>

        <p>
          But a home is built only once. A mistake happens once —
          and its cost can run into lakhs.
        </p>

        <h2>
          Before choosing a consultant, make sure you check these five
          important things.
        </h2>

        <h3>1. Do they conduct a site visit?</h3>

        <p>
          A proper Vastu consultation involves physically studying the plot
          orientation, surrounding structures, natural light and site
          conditions before making recommendations.
        </p>

        <h3>2. Do they have an architectural background?</h3>

        <p>
          Vastu and architecture work together. A consultant with
          architectural understanding avoids impractical recommendations.
        </p>

        <h3>3. Do they provide a written report?</h3>

        <p>
          A structured written report keeps every recommendation documented
          clearly for future reference.
        </p>

        <h3>4. Do they recommend demolition?</h3>

        <p>
          Correct planning from the beginning removes the need for
          unnecessary reconstruction later.
        </p>

        <h3>
          5. Does the senior expert personally handle the project?
        </h3>

        <p>
          Experience matters. Senior-level involvement ensures better
          decision-making and practical guidance.
        </p>

        <h2>Why these points matter</h2>

        <p>
          Most consultations today are rushed or generic. Thoughtful
          planning creates long-term clarity, functionality and peace
          within a home.
        </p>

        <p>
          Take your time while choosing a consultant. Once a drawing is
          finalized, changing major decisions becomes expensive.
        </p>

        <div className="blog-button-wrapper">

          <Link
            href="https://wa.me/917710788800"
            target="_blank"
            className="blog-button"
          >
            Connect on WhatsApp
          </Link>

        </div>

      </article>

    </main>
  );
}