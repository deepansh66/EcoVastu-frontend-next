import Link from "next/link";

import "@/styles/layout/Footer.css";

export default function Footer() {

  return (

    <footer className="footer">

      <div className="footer-container">

        <h2>

          EcoVastu Spaces

        </h2>

        <p>

          Professional Vastu Consultation,
          Architecture & Interior Planning.

        </p>

        <div className="footer-links">

          <Link href="/">Home</Link>

          <Link href="/about">About</Link>

          <Link href="/services">Services</Link>

          <Link href="/contact">Contact</Link>

        </div>

        <p className="copyright">

          © {new Date().getFullYear()} EcoVastu Spaces.
          All Rights Reserved.

        </p>

      </div>

    </footer>

  );

}