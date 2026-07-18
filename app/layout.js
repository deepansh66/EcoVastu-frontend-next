import "@/styles/globals/globals.css";
import "@/styles/globals/animations.css";
import GoogleTranslate from "@/components/ui/GoogleTranslate";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://ecovastuspaces.com"),

  title: {
    default: "EcoVastu Spaces",
    template: "%s | EcoVastu Spaces",
  },

  description:
    "Professional Vastu Consultation for Homes, Offices, Commercial Spaces and Architecture.",

  keywords: [
    "Vastu",
    "Vastu Consultant",
    "Punjab",
    "Architecture",
    "Interior",
    "EcoVastu Spaces",
  ],

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body>

        <Navbar />

        <main>

          {children}

        </main>

        <Footer />

      </body>

    </html>
  );
}