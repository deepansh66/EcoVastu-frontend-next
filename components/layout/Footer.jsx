import Link from "next/link";

import "@/styles/layout/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <h2>EcoVastu Spaces</h2>

          <p>
            Professional Vastu Consultation,
            Architecture & Interior Planning.
            Helping families and businesses
            create harmonious living and working spaces.
          </p>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link href="/">Home</Link>

          <Link href="/about">About</Link>

          <Link href="/services">Services</Link>

          <Link href="/blog">Blog</Link>

          <Link href="/contact">Contact</Link>

        </div>

        <div className="footer-contact">

          <h3>Contact</h3>

          <p>📍 Punjab, India</p>

          <p>📞 +91 77107 88800</p>

          <p>✉️ ecovastuspaces@gmail.com</p>

        </div>

      </div>

      <div className="footer-bottom">

        <p>

          © {new Date().getFullYear()} EcoVastu Spaces.
          All Rights Reserved.

        </p>

      </div>

    </footer>
  );
}