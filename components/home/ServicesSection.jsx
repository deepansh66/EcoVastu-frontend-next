import Image from "next/image";
import Link from "next/link";

import "@/styles/home/ServicesSection.css";

const services = [

  {
    title: "Residential Vastu",
    image: "/services/residential.webp",
    description:
      "Professional Vastu consultation for homes, villas and apartments.",
    link: "/services",
  },

  {
    title: "Commercial Vastu",
    image: "/services/commercial.webp",
    description:
      "Planning solutions for offices, showrooms, factories and businesses.",
    link: "/services",
  },

  {
    title: "Architecture Planning",
    image: "/services/architecture.webp",
    description:
      "Modern architectural planning integrated with Vastu principles.",
    link: "/services",
  },

  {
    title: "Interior Design",
    image: "/services/interior.webp",
    description:
      "Functional, elegant and harmonious interior planning for every space.",
    link: "/services",
  },

];

export default function ServicesSection() {

  return (

    <section className="services-section">

      <div className="section-heading">

        <span className="section-tag">

          Our Services

        </span>

        <h2>

          Complete Planning Solutions
          For Every Space

        </h2>

        <p>

          We provide practical consultation for
          residential, commercial and architectural
          projects with a focus on harmony,
          functionality and modern design.

        </p>

      </div>

      <div className="services-grid">

        {services.map((service) => (

          <div
            className="service-card"
            key={service.title}
          >

            <Image
              src={service.image}
              alt={service.title}
              width={500}
              height={350}
            />

            <div className="service-content">

              <h3>

                {service.title}

              </h3>

              <p>

                {service.description}

              </p>

              <Link href={service.link}>

                Learn More →

              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}