import Image from "next/image";
import "@/styles/home/Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Mohali, Punjab",
    image: "/testimonials/client1.jpg",
    review:
      "EcoVastu Spaces helped us optimize our home's layout with practical Vastu guidance. The consultation was clear, professional, and easy to follow.",
  },
  {
    id: 2,
    name: "Neha Gupta",
    location: "Chandigarh",
    image: "/testimonials/client2.jpg",
    review:
      "The suggestions were simple yet effective. We appreciated the balance between traditional Vastu principles and modern architectural planning.",
  },
  {
    id: 3,
    name: "Amit Verma",
    location: "Ludhiana",
    image: "/testimonials/client3.jpg",
    review:
      "Excellent experience from start to finish. Every recommendation was tailored to our property instead of using generic advice.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-section">

      <div className="section-heading">
        <span className="section-tag">Testimonials</span>

        <h2>What Our Clients Say</h2>

        <p>
          We value every client's experience and strive to deliver practical,
          personalized consultation for every project.
        </p>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>

            <div className="client-info">

              {/* <Image
                src={item.image}
                alt={item.name}
                width={70}
                height={70}
              /> */}

              <div>
                <h3>{item.name}</h3>
                <span>{item.location}</span>
              </div>

            </div>

            <div className="stars">
              ★★★★★
            </div>

            <p className="review">
              "{item.review}"
            </p>

          </div>
        ))}
      </div>

    </section>
  );
}