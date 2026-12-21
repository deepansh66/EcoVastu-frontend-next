import "./preview.css";
// Self-hosted fonts via Fontsource (npm) — the woff2 files ship with the
// packages, so the build needs no Google Fonts network access. The @font-face
// family names match the CSS font-family names ("Playfair Display",
// "Newsreader", "Jost", "Manrope"), so no Google Fonts <link> tags needed.
import "@fontsource/playfair-display/latin-500.css";
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/playfair-display/latin-500-italic.css";
import "@fontsource/playfair-display/latin-600-italic.css";
import "@fontsource/newsreader/latin-400-italic.css";
import "@fontsource/newsreader/latin-500-italic.css";
import "@fontsource/jost/latin-400.css";
import "@fontsource/jost/latin-500.css";
import "@fontsource/jost/latin-600.css";
import "@fontsource/jost/latin-700.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SiteEffects from "@/components/site/SiteEffects";
import { SITE_URL, HOME_TITLE, HOME_DESC, HERO_IMAGE } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: "%s | EcoVastu Spaces" },
  description: HOME_DESC,
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    title: "EcoVastu Spaces — Vastu Consultant in the Tricity",
    description: "Vastu consultation for homes, offices & factories, Vastu house maps, interior design and online Vastu plans — practical remedies, no unnecessary demolition. Call +91 77107 88800.",
    url: SITE_URL + "/",
    siteName: "EcoVastu Spaces",
    type: "website",
    images: [{ url: "https://www.ecovastuspaces.com/images/og-hero-classical-palace-v2.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Illustrative ultra-premium classical palace villa at dusk with warm golden lighting, arched entrance, palm trees and luxury cars — EcoVastu Spaces, Vastu Consultant in the Tricity" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoVastu Spaces — Vastu Consultant in the Tricity",
    description: "Vastu consultation, Vastu house maps, interior design and online Vastu plans across North India. Call +91 77107 88800.",
    images: ["https://www.ecovastuspaces.com/images/og-hero-classical-palace-v2.jpg"],
  },
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
  verification: { google: "0uLzKhAJqloD7zUmqbRQGmHva1fEP-tMPKqGRLFwDnc" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#123c2d" },
    { media: "(prefers-color-scheme: dark)", color: "#141413" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteEffects />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        {/* Language toggle fallback: delegated click, works even if React hydration is delayed/blocked */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function setLang(lang){document.querySelectorAll("[data-en],[data-hi]").forEach(function(n){var v=n.getAttribute(lang==="hi"?"data-hi":"data-en");if(v!==null)n.innerHTML=v;});document.querySelectorAll("img[data-alt-en]").forEach(function(n){var v=n.getAttribute(lang==="hi"?"data-alt-hi":"data-alt-en");if(v!==null)n.alt=v;});document.documentElement.lang=lang==="hi"?"hi":"en";document.querySelectorAll(".lang-btn").forEach(function(b){var on=b.getAttribute("data-lang")===lang;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");});try{localStorage.setItem("ecovastu-lang",lang);}catch(e){}}document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".lang-btn");if(b)setLang(b.getAttribute("data-lang"));});function apply(){try{setLang(localStorage.getItem("ecovastu-lang")||"en");}catch(e){}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply);else apply();})();`,
          }}
        />
        {/* Google Analytics 4 — loaded after page load so it never delays LCP */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-WX2EC85EB7');(function(){function loadGA(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-WX2EC85EB7';document.head.appendChild(s);}if(document.readyState==='complete')setTimeout(loadGA,1500);else window.addEventListener('load',function(){setTimeout(loadGA,1500);});})();`,
          }}
        />
      </body>
    </html>
  );
}
