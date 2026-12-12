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
    title: "EcoVastu Spaces — Vastu Consultant in Punjab",
    description: "Vastu consultation for homes, offices & factories, Vastu house maps, interior design and online Vastu plans — practical remedies, no unnecessary demolition. Call +91 77107 88800.",
    url: SITE_URL + "/",
    siteName: "EcoVastu Spaces",
    type: "website",
    images: [{ url: HERO_IMAGE, width: 1200, height: 800, alt: "Neoclassical front elevation of a new home — a house map made with Vastu by EcoVastu Spaces" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoVastu Spaces — Vastu Consultant in Punjab",
    description: "Vastu consultation, Vastu house maps, interior design and online Vastu plans across North India. Call +91 77107 88800.",
    images: [HERO_IMAGE],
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
      <body>
        <SiteEffects />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        {/* Google Analytics 4 (async, does not block rendering) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-WX2EC85EB7"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-WX2EC85EB7');`,
          }}
        />
      </body>
    </html>
  );
}
