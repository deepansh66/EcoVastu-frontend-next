import Link from "next/link";
import "@/styles/services/Services.css";

export const metadata = {
  title: "Vastu Consultation Services | EcoVastu Spaces",
  description:
    "Professional Vastu consultation services for homes, commercial properties, interiors, new construction, industrial spaces and NRI clients.",
};

export default function ServicesPage() {
  return (
    <main className="services-page">

      {/* INTRO */}

      <section className="services-intro">

        <h1>
          What We Do —
          <br />
          And How We Do It
        </h1>

        <p className="services-intro-text">
          Most people come to us at one of three moments.
          <br />
          <br />
          They are about to build — and want to get it right before the
          foundation is poured.
          <br />
          <br />
          They are already living somewhere — and something has always felt
          slightly off, though they could never say exactly what.
          <br />
          <br />
          Or they are buying — and want to know, before they sign,
          whether this is the right space.
          <br />
          <br />
          Wherever you are in that journey —
          there is a place to begin.
        </p>

      </section>

      {/* 1 */}

      <section className="service-block">

        <div className="service-left">

          <p className="service-label">
            VASTU ASSESSMENT
          </p>

          <h2>Vastu Assessment</h2>

        </div>

        <div className="service-right">

          <h3>
            A complete reading of your space.
            In writing. With reasons.
          </h3>

          <p>
            Most Vastu consultations end with vague recommendations that are
            difficult to understand and harder to implement.
          </p>

          <p>
            Ours ends with a structured written report that explains what is
            working, what should improve and why.
          </p>

          <div className="service-meta">

            <h4>Best for</h4>

            <p>
              Anyone wanting to understand their property before making
              changes.
            </p>

          </div>

          <div className="service-meta">

            <h4>What you receive</h4>

            <p>
              Complete written Vastu Assessment Report.
            </p>

          </div>

        </div>

      </section>

      {/* 2 */}

      <section className="service-block">

        <div className="service-left">

          <p className="service-label">
            NEW CONSTRUCTION
          </p>

          <h2>
            New Construction
          </h2>

        </div>

        <div className="service-right">

          <h3>
            Get it right before
            the first brick.
          </h3>

          <p>
            Planning is where everything begins.
            We integrate architecture and Vastu from day one.
          </p>

          <div className="service-meta">

            <h4>Best for</h4>

            <p>
              Plot owners and families planning a new home.
            </p>

          </div>

          <div className="service-meta">

            <h4>What you receive</h4>

            <p>
              Floor planning, entrance guidance,
              orientation and construction advice.
            </p>

          </div>

        </div>

      </section>

      {/* 3 */}

      <section className="service-block">

        <div className="service-left">

          <p className="service-label">
            EXISTING PROPERTY
          </p>

          <h2>
            Existing Property
          </h2>

        </div>

        <div className="service-right">

          <h3>
            Improve the home you already have.
          </h3>

          <p>
            Most existing properties can be improved without demolition.
          </p>

          <p>
            We identify practical corrections that actually work.
          </p>

        </div>

      </section>

      {/* 4 */}

      <section className="service-block">

        <div className="service-left">

          <p className="service-label">
            INTERIOR DESIGN
          </p>

          <h2>
            Interior Design
          </h2>

        </div>

        <div className="service-right">

          <h3>
            Beautiful.
            Functional.
            Vastu aligned.
          </h3>

          <p>
            Interior planning and Vastu should work together,
            not separately.
          </p>

        </div>

      </section>

      {/* 5 */}

      <section className="service-block">

        <div className="service-left">

          <p className="service-label">
            COMMERCIAL
          </p>

          <h2>
            Commercial &
            Industrial
          </h2>

        </div>

        <div className="service-right">

          <h3>
            Business spaces require
            strategic planning.
          </h3>

          <p>
            Offices, factories,
            showrooms and commercial projects.
          </p>

        </div>

      </section>

      {/* 6 */}

      <section className="service-block">

        <div className="service-left">

          <p className="service-label">
            REMOTE CONSULTATION
          </p>

          <h2>
            Remote & NRI
          </h2>

        </div>

        <div className="service-right">

          <h3>
            Professional consultation
            from anywhere.
          </h3>

          <p>
            We regularly consult clients across India and abroad.
          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="services-cta">

        <p className="services-eyebrow">
          LET'S BEGIN
        </p>

        <h2>
          Not sure which service
          fits your situation?
        </h2>

        <p>
          Most of our clients begin with a conversation,
          not a decision.
        </p>

        <Link
          href="https://wa.me/917710788800"
          target="_blank"
          className="services-btn"
        >
          Connect on WhatsApp →
        </Link>

        <span className="services-location">
          Barnala · Ludhiana · Tricity · Pan-India · NRI Consultations
        </span>

      </section>

    </main>
  );
}