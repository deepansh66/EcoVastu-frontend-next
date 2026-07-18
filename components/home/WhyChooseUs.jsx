import Image from "next/image";

import "@/styles/home/WhyChooseUs.css";

const features = [

  {
    title: "Professional Consultation",

    description:
      "Every recommendation is based on practical analysis rather than generic suggestions.",

    icon: "/icons/consultation.png",
  },

  {
    title: "Architecture Knowledge",

    description:
      "Modern architectural planning combined with traditional Vastu principles.",

    icon: "/icons/architecture.png",
  },

  {
    title: "Site Assessment",

    description:
      "Property orientation, surroundings, natural light and planning are carefully evaluated.",

    icon: "/icons/site.png",
  },

  {
    title: "Personalized Solutions",

    description:
      "Every property is unique, so every consultation is tailored to your specific requirements.",

    icon: "/icons/personalized.png",
  },

];

export default function WhyChooseUs() {

  return (

    <section className="why-section">

      <div className="why-heading">

        <span className="section-tag">

          Why Choose Us

        </span>

        <h2>

          Professional Guidance
          For Better Living Spaces

        </h2>

        <p>

          Our goal is not simply to follow traditional
          concepts but to create spaces that are
          practical, aesthetically pleasing and
          function efficiently for everyday life.

        </p>

      </div>

      <div className="why-grid">

        {features.map((item) => (

          <div
            className="why-card"
            key={item.title}
          >


            <h3>

              {item.title}

            </h3>

            <p>

              {item.description}

            </p>

          </div>

        ))}

      </div>

    </section>

  );

}