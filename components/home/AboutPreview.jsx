import Image from "next/image";
import Link from "next/link";

import "@/styles/home/AboutPreview.css";

export default function AboutPreview() {

  return (

    <section className="about-preview">

      <div className="about-image">

        <Image
          src="/about/about-home.webp"
          alt="EcoVastu Spaces"
          width={600}
          height={700}
        />

      </div>

      <div className="about-content">

        <span className="section-tag">

          About EcoVastu Spaces

        </span>

        <h2>

          Where Ancient Wisdom Meets Modern Design

        </h2>

        <p>

          EcoVastu Spaces helps homeowners,
          architects, builders and businesses
          create spaces that are balanced,
          functional and aesthetically pleasing.

        </p>

        <p>

          Our consultation combines traditional
          Vastu principles with modern
          architectural planning to ensure every
          space is practical, comfortable and
          aligned with your goals.

        </p>

        <div className="about-features">

          <div>

            ✓ Residential Vastu

          </div>

          <div>

            ✓ Commercial Vastu

          </div>

          <div>

            ✓ Architectural Planning

          </div>

          <div>

            ✓ Interior Guidance

          </div>

        </div>

        <Link
          href="/about"
          className="primary-btn"
        >

          Learn More

        </Link>

      </div>

    </section>

  );

}