"use client";
import GoogleTranslate from "@/components/ui/GoogleTranslate";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

import "@/styles/layout/Navbar.css";

export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const links = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Services",
      href: "/services",
    },
    {
      name: "Blog",
      href: "/blog",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ];

  return (
    <header className="navbar">

      <div className="nav-container">

        <Link
          href="/"
          className="logo"
        >
          <Image
            src="/logo/logo.png"
            alt="EcoVastu Spaces"
            width={46}
            height={46}
            priority
          />

          <span>
            EcoVastu Spaces
          </span>
        </Link>

        <nav className={open ? "nav active" : "nav"}>

          {links.map((link) => (

            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "active"
                  : ""
              }
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>

          ))}

           <GoogleTranslate />          
        </nav>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Navigation"
        >
          ☰
        </button>

      </div>

    </header>
  );
}