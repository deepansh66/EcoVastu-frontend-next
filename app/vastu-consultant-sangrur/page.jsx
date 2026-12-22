import { vastuConsultantSangrurHtml } from "@/lib/previewHtml";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Vastu Consultant in Sangrur | EcoVastu Spaces \u2014 Rajiv Garg", description: "Sangrur mein plot liya hai ya map banana hai? EcoVastu Spaces se construction se pehle Vastu check kar lein — Rajiv Garg, 30+ years site experience, exact degree reading. WhatsApp +91 77107 88800.", path: "/vastu-consultant-sangrur", image: "https://www.ecovastuspaces.com/images/vastu-consultant-sangrur-house.webp", imageAlt: "Illustrative concept", imageWidth: 1200, imageHeight: 800 });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#webpage",
      "url": "https://www.ecovastuspaces.com/vastu-consultant-sangrur",
      "name": "Vastu Consultant in Sangrur | EcoVastu Spaces — Rajiv Garg",
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "breadcrumb": {
        "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://www.ecovastuspaces.com/images/vastu-consultant-sangrur-house.webp",
        "caption": "Illustrative concept"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.ecovastuspaces.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Areas We Serve",
          "item": "https://www.ecovastuspaces.com/areas"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Vastu Consultant in Sangrur",
          "item": "https://www.ecovastuspaces.com/vastu-consultant-sangrur"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#service",
      "name": "Vastu Consultation in Sangrur",
      "description": "Vastu consultation, Vastu house maps, interior design in Sangrur, Punjab — exact direction measurement, practical remedies without unnecessary demolition.",
      "provider": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "areaServed": [
        "Sangrur",
        "Sunam",
        "Dhuri",
        "Lehragaga",
        "Longowal",
        "Bhawanigarh",
        "Dirba",
        "Moonak",
        "Khanauri",
        "Cheema"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.ecovastuspaces.com/vastu-consultant-sangrur#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Map ban gaya hai, ab Vastu check ka fayda hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan, agar construction start nahi hua. Drawing mein chhoti tabdeeli se entrance aur kitchen correct zone mein aa jaate hain."
          }
        },
        {
          "@type": "Question",
          "name": "Plot ki facing kaun si sabse achhi hoti hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Koi facing kharab nahi hoti, entrance pad correct hona chahiye. East, north, west, south — har facing ka correct pad alag hai."
          }
        },
        {
          "@type": "Question",
          "name": "Kya aap Sunam aur Dhuri mein Vastu ke liye aate hain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Haan, Sangrur district ke sab towns mein on-site visit appointment par hoti hai. Pehle map WhatsApp par bhejein."
          }
        },
        {
          "@type": "Question",
          "name": "Shop ka Vastu bhi hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hota hai. Entrance, display area, billing counter, store, toilet etc. check hote hain, bina tod-phod pehle."
          }
        },
        {
          "@type": "Question",
          "name": "Factory ka Vastu bhi hota hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hota hai. Entrance, office, production area, store, pantry, retiring room, toilet etc. check hote hain."
          }
        },
        {
          "@type": "Question",
          "name": "Report milti hai ya sirf guidance hoti hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Clear written report milti hai, simple language mein samjha kar, as per client's need Hindi, Punjabi ya English mein. Baad mein bhi follow-up support rehta hai."
          }
        },
        {
          "@type": "Question",
          "name": "Ready home hai, wall todni padegi kya?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Important nahi. Pehle placement aur room-use se correction hoti hai. Tod-phod last option hai, wo bhi aapki choice se."
          }
        },
        {
          "@type": "Question",
          "name": "Visit par kaun aata hai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Rajiv Garg khud. Measurement scientific instruments se hoti hai, phone compass se nahi, taaki degree wrong na ho."
          }
        },
        {
          "@type": "Question",
          "name": "Online mein kya bhejun?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Map, facing aur photos WhatsApp par. Wahi written report milegi jo site visit par milti hai."
          }
        },
        {
          "@type": "Question",
          "name": "Fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Scope par depend karti hai. WhatsApp par requirement bhejein, transparent fees, hidden charge nahi."
          }
        }
      ]
    }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div dangerouslySetInnerHTML={{ __html: vastuConsultantSangrurHtml }} />
    </>
  );
}
