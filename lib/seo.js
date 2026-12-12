// Shared SEO helpers + JSON-LD copied from the approved preview <head>.
// Homepage graph: only change vs the preview is data-URI image/logo -> absolute URLs.
export const SITE_URL = "https://www.ecovastuspaces.com";
export const HERO_IMAGE = "https://www.ecovastuspaces.com/images/hero.webp";
export const HOME_TITLE = "Vastu Consultant in Punjab | EcoVastu Spaces — Consultation, House Maps & Interiors";
export const HOME_DESC = "Vastu consultant in Punjab — EcoVastu Spaces offers Vastu consultation for homes, offices & factories, Vastu house maps, interior design and online Vastu plans across North India. Practical remedies, no unnecessary demolition. Call +91 77107 88800.";
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "#business",
      "name": "EcoVastu Spaces",
      "description": "Vastu consultant in Punjab. Vastu consultation for existing homes, offices and factories, Vastu house maps for new homes, interior design, design + build, and online Vastu plan concepts for plots across India and abroad. Practical remedies first — no unnecessary demolition, no fear-based advice.",
      "telephone": "+91-77107-88800",
      "image": "https://www.ecovastuspaces.com/images/hero.webp",
      "logo": "https://www.ecovastuspaces.com/images/logo.png",
      "areaServed": [
        "Punjab",
        "Haryana",
        "Himachal Pradesh",
        "Chandigarh Tricity",
        "Worldwide (online)"
      ],
      "sameAs": [
        "https://www.facebook.com/ecovastuspaces",
        "https://www.instagram.com/ecovastuspaces"
      ],
      "founder": {
        "@type": "Person",
        "name": "Rajiv Garg",
        "jobTitle": "Principal Consultant",
        "description": "Diploma in Civil Engineering. 30+ years of practice."
      },
      "employee": {
        "@type": "Person",
        "name": "Geeta Garg",
        "jobTitle": "Interior Designer",
        "description": "Diploma in Interior Design. Leads interior design, client coordination and follow-up."
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-77107-88800",
        "contactType": "customer service",
        "areaServed": [
          "Punjab",
          "Haryana",
          "Himachal Pradesh",
          "IN",
          "Worldwide"
        ],
        "availableLanguage": [
          "English",
          "Hindi"
        ]
      },
      "knowsAbout": [
        "Vastu Shastra",
        "Vastu consultation",
        "16-direction Vastu analysis",
        "Vastu house maps",
        "South-facing house Vastu",
        "Interior design",
        "Online Vastu plan"
      ],
      "slogan": "Practical remedies first — no unnecessary demolition, no fear-based advice.",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Vastu & Design Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Vastu Consultation",
              "description": "Complete on-site / online Vastu check of an existing home, office or factory — all 16 directions analysed with an exact degree reading, room-by-room advice and a clear written report."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Vastu House Maps",
              "description": "House map made before construction — Vastu grid based on the plot's direction and size, entrance on the correct pada, kitchen, bedroom, pooja and toilet in their right zones."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Interior Design",
              "description": "Interior design for living rooms, kitchens, bedrooms or the whole home — balancing Vastu, premium looks and everyday comfort."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Design + Build",
              "description": "One team from design to construction — map, interiors and execution together, so what is designed is exactly what gets built."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Online Vastu Plan",
              "description": "Share your plot size, facing and rooms needed from anywhere in India or abroad and get a human-reviewed Vastu floor plan concept with climate notes. Concept only — not a construction or approval drawing."
            }
          }
        ]
      }
    },
    {
      "@type": "WebSite",
      "@id": "#website",
      "name": "EcoVastu Spaces",
      "publisher": {
        "@id": "#business"
      },
      "inLanguage": [
        "en",
        "hi"
      ]
    },
    {
      "@type": "Blog",
      "@id": "#blog",
      "name": "EcoVastu Spaces — Vastu Knowledge Hub",
      "publisher": {
        "@id": "#business"
      },
      "inLanguage": [
        "en",
        "hi"
      ],
      "blogPost": [
        {
          "@type": "BlogPosting",
          "headline": "Before You Book a Flat, Do Just This One Direction Check — How to Check Your Home's Direction Correctly",
          "datePublished": "2026-11-28",
          "author": {
            "@type": "Person",
            "name": "Rajiv Garg"
          }
        },
        {
          "@type": "BlogPosting",
          "headline": "In Which Direction Should the Mandir Be in Your Home?",
          "datePublished": "2026-11-27",
          "author": {
            "@type": "Person",
            "name": "Rajiv Garg"
          }
        },
        {
          "@type": "BlogPosting",
          "headline": "How to Choose a Vastu Consultant in Punjab?",
          "datePublished": "2026-11-26",
          "author": {
            "@type": "Person",
            "name": "Rajiv Garg"
          }
        },
        {
          "@type": "BlogPosting",
          "headline": "South Facing House Vastu — Myths, Facts and a Practical Guide",
          "datePublished": "2026-11-25",
          "author": {
            "@type": "Person",
            "name": "Rajiv Garg"
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Will I need demolition for Vastu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases, no. The first effort is through furniture placement, colours and small adjustments. Demolition is suggested only when there is no other way — and only after explaining it fully first."
          }
        },
        {
          "@type": "Question",
          "name": "Can the consultation be done online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Send your home's map and photos on WhatsApp — you get the direction reading and report online. If needed, an on-site visit can also be arranged."
          }
        },
        {
          "@type": "Question",
          "name": "How is a new home's map made with Vastu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Based on the plot's direction and size, a Vastu grid is made first, then a detailed map with modern technology — so the kitchen, bedroom, pooja and entrance all fall in their right directions."
          }
        },
        {
          "@type": "Question",
          "name": "Is a south-facing house bad as per Vastu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not on its own. Direction is only one part of the check — the entrance's exact pada, natural light, ventilation, shading and room planning matter just as much, which is why two south-facing homes can feel completely different. Decide only after a proper direction and layout check, not on direction alone."
          }
        },
        {
          "@type": "Question",
          "name": "What is the consultation fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The fee depends on the type and size of the space — separate for home, office and factory. WhatsApp your details, and the exact fee will be shared clearly upfront. Call: +91 77107 88800."
          }
        },
        {
          "@type": "Question",
          "name": "Is it right to put photos of deities on the main gate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our advice — no. A deity's place is in the temple with respect, not on the gate, where the photo faces sun, rain and dust. For the gate, Shubh-Labh, Swastik or Om are considered right."
          }
        },
        {
          "@type": "Question",
          "name": "Which areas do you serve, and how do I book?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "EcoVastu Spaces offers on-site consultation across Punjab, Haryana, Himachal Pradesh and the Tricity, and online consultation anywhere in India and abroad — send your home's map and photos on WhatsApp to book. Call: +91 77107 88800."
          }
        }
      ]
    }
  ]
};
export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Will I need demolition for Vastu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In most cases, no. The first effort is through furniture placement, colours and small adjustments. Demolition is suggested only when there is no other way — and only after explaining it fully first."
      }
    },
    {
      "@type": "Question",
      "name": "Can the consultation be done online?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Send your home's map and photos on WhatsApp — you get the direction reading and report online. If needed, an on-site visit can also be arranged."
      }
    },
    {
      "@type": "Question",
      "name": "How is a new home's map made with Vastu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Based on the plot's direction and size, a Vastu grid is made first, then a detailed map with modern technology — so the kitchen, bedroom, pooja and entrance all fall in their right directions."
      }
    },
    {
      "@type": "Question",
      "name": "Is a south-facing house bad as per Vastu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not on its own. Direction is only one part of the check — the entrance's exact pada, natural light, ventilation, shading and room planning matter just as much, which is why two south-facing homes can feel completely different. Decide only after a proper direction and layout check, not on direction alone."
      }
    },
    {
      "@type": "Question",
      "name": "What is the consultation fee?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The fee depends on the type and size of the space — separate for home, office and factory. WhatsApp your details, and the exact fee will be shared clearly upfront. Call: +91 77107 88800."
      }
    },
    {
      "@type": "Question",
      "name": "Is it right to put photos of deities on the main gate?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our advice — no. A deity's place is in the temple with respect, not on the gate, where the photo faces sun, rain and dust. For the gate, Shubh-Labh, Swastik or Om are considered right."
      }
    },
    {
      "@type": "Question",
      "name": "Which areas do you serve, and how do I book?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EcoVastu Spaces offers on-site consultation across Punjab, Haryana, Himachal Pradesh and the Tricity, and online consultation anywhere in India and abroad — send your home's map and photos on WhatsApp to book. Call: +91 77107 88800."
      }
    }
  ]
};
export const blogJsonLd = {
  "flat-direction-check": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Before You Book a Flat, Do Just This One Direction Check",
    "description": "Father sahab's message, the phone-compass trap & the 5-point booking checklist",
    "datePublished": "2026-11-28",
    "dateModified": "2026-12-02",
    "author": {
      "@type": "Person",
      "name": "Rajiv Garg"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EcoVastu Spaces"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/flat-direction-check"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ]
  },
  "mandir-direction": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "In Which Direction Should the Mandir Be in Your Home?",
    "description": "Plan, centre & the space around the mandir — not a name alone",
    "datePublished": "2026-11-27",
    "dateModified": "2026-12-02",
    "author": {
      "@type": "Person",
      "name": "Rajiv Garg"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EcoVastu Spaces"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/mandir-direction"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ]
  },
  "choose-vastu-consultant-punjab": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "How to Choose a Vastu Consultant in Punjab?",
    "description": "Site visit, written report & senior expert — the full checklist",
    "datePublished": "2026-11-26",
    "dateModified": "2026-12-02",
    "author": {
      "@type": "Person",
      "name": "Rajiv Garg"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EcoVastu Spaces"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/choose-vastu-consultant-punjab"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ]
  },
  "south-facing-house": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "South Facing House Vastu — Myths, Facts and a Practical Guide",
    "description": "Why direction alone never decides — and what actually does",
    "datePublished": "2026-11-25",
    "dateModified": "2026-12-02",
    "author": {
      "@type": "Person",
      "name": "Rajiv Garg"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EcoVastu Spaces"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/south-facing-house"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ]
  }
};

export function pageMeta({ title, description, path, type = "website" }) {
  const url = SITE_URL + path;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: "EcoVastu Spaces", type,
      images: [{ url: HERO_IMAGE, width: 1200, height: 800,
        alt: "Neoclassical front elevation of a new home — a house map made with Vastu by EcoVastu Spaces" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [HERO_IMAGE] },
  };
}
