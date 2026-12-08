import "./preview.css";
import { Playfair_Display, Newsreader, Jost, Manrope } from "next/font/google";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SiteEffects from "@/components/site/SiteEffects";
import { SITE_URL, HOME_TITLE, HOME_DESC, HERO_IMAGE } from "@/lib/seo";

// Self-hosted fonts (next/font/google) for the families the preview CSS uses.
// The @font-face family names match the CSS font-family names, so no Google
// Fonts <link> tags are needed.
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], weight: ["400", "500"], style: ["italic"], display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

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
      <body className={`${playfair.className} ${newsreader.className} ${jost.className} ${manrope.className}`}>
        <SiteEffects />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
