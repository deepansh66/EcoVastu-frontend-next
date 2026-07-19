import Link from "next/link";
import "@/styles/home/Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <h1>
          Rooted in Wisdom,
          <br />
          Styled for Today
        </h1>

        <p>
          Bring balance, positivity,
          and success into your life.
        </p>

        {/* <Link href="/appointment">
          <button className="hero-btn">
            Book Consultation
          </button>
        </Link> */}
      </div>
    </section>
  );
}