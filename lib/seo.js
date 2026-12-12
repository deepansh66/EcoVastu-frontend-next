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
      "@id": "https://www.ecovastuspaces.com/#business",
      "@type": "ProfessionalService",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN",
        "addressLocality": "Barnala",
        "addressRegion": "Punjab",
        "postalCode": "148101",
        "streetAddress": "Gurudwara Singh Sabha, Sadar Bazar Rd"
      },
      "areaServed": [
        "Punjab",
        "Haryana",
        "Himachal Pradesh",
        "Chandigarh Tricity",
        "Worldwide (online)"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "areaServed": [
          "Punjab",
          "Haryana",
          "Himachal Pradesh",
          "IN",
          "Worldwide"
        ],
        "availableLanguage": [
          "English",
          "Hindi",
          "Punjabi"
        ],
        "contactType": "customer service",
        "telephone": "+91-77107-88800"
      },
      "description": "Vastu consultant in Punjab. Vastu consultation for existing homes, offices and factories, Vastu house maps for new homes, interior design, design + build, and online Vastu plan concepts for plots across India and abroad. Practical remedies first — no unnecessary demolition, no fear-based advice.",
      "employee": {
        "@id": "https://www.ecovastuspaces.com/#geeta-garg"
      },
      "founder": {
        "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "description": "Complete on-site / online Vastu check of an existing home, office or factory — all 16 directions analysed with an exact degree reading, room-by-room advice and a clear written report.",
              "name": "Vastu Consultation",
              "provider": {
                "@id": "https://www.ecovastuspaces.com/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "description": "House map made before construction — Vastu grid based on the plot's direction and size, entrance on the correct pada, kitchen, bedroom, pooja and toilet in their right zones.",
              "name": "Vastu House Maps",
              "provider": {
                "@id": "https://www.ecovastuspaces.com/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "description": "Interior design for living rooms, kitchens, bedrooms or the whole home — balancing Vastu, premium looks and everyday comfort.",
              "name": "Interior Design",
              "provider": {
                "@id": "https://www.ecovastuspaces.com/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "description": "One team from design to construction — map, interiors and execution together, so what is designed is exactly what gets built.",
              "name": "Design + Build",
              "provider": {
                "@id": "https://www.ecovastuspaces.com/#business"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "description": "Share your plot size, facing and rooms needed from anywhere in India or abroad and get a human-reviewed Vastu floor plan concept with climate notes. Concept only — not a construction or approval drawing.",
              "name": "Online Vastu Plan",
              "provider": {
                "@id": "https://www.ecovastuspaces.com/#business"
              }
            }
          }
        ],
        "name": "Vastu & Design Services"
      },
      "image": "https://www.ecovastuspaces.com/images/hero.webp",
      "knowsAbout": [
        "Vastu Shastra",
        "Vastu consultation",
        "16-direction Vastu analysis",
        "Vastu house maps",
        "South-facing house Vastu",
        "Interior design",
        "Online Vastu plan"
      ],
      "logo": "https://www.ecovastuspaces.com/images/logo.png",
      "name": "EcoVastu Spaces",
      "sameAs": [
        "https://www.facebook.com/ecovastuspaces",
        "https://www.instagram.com/ecovastuspaces",
        "https://www.youtube.com/@DailyVastuTips",
        "https://maps.app.goo.gl/F1Xuon4vyk4Y4LGu5"
      ],
      "slogan": "Practical remedies first — no unnecessary demolition, no fear-based advice.",
      "telephone": "+91-77107-88800",
      "url": "https://www.ecovastuspaces.com/",
      "hasMap": "https://maps.app.goo.gl/F1Xuon4vyk4Y4LGu5",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 30.375635,
        "longitude": 75.5469504
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "10:00",
          "closes": "19:00"
        }
      ]
    },
    {
      "@id": "https://www.ecovastuspaces.com/#rajiv-garg",
      "@type": "Person",
      "description": "Diploma in Civil Engineering. 30+ years of practice.",
      "jobTitle": "Principal Consultant",
      "name": "Rajiv Garg",
      "url": "https://www.ecovastuspaces.com/about",
      "worksFor": {
        "@id": "https://www.ecovastuspaces.com/#business"
      }
    },
    {
      "@id": "https://www.ecovastuspaces.com/#geeta-garg",
      "@type": "Person",
      "description": "Diploma in Interior Design. Leads interior design, client coordination and follow-up.",
      "jobTitle": "Interior Designer",
      "name": "Geeta Garg",
      "url": "https://www.ecovastuspaces.com/about",
      "worksFor": {
        "@id": "https://www.ecovastuspaces.com/#business"
      }
    },
    {
      "@id": "https://www.ecovastuspaces.com/#website",
      "@type": "WebSite",
      "inLanguage": [
        "en",
        "hi"
      ],
      "name": "EcoVastu Spaces",
      "publisher": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "url": "https://www.ecovastuspaces.com/"
    },
    {
      "@id": "https://www.ecovastuspaces.com/#webpage",
      "@type": "WebPage",
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "inLanguage": [
        "en",
        "hi"
      ],
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "name": "Vastu Consultant in Punjab | EcoVastu Spaces — Consultation, House Maps & Interiors",
      "url": "https://www.ecovastuspaces.com/"
    },
    {
      "@id": "https://www.ecovastuspaces.com/blog#blog",
      "@type": "Blog",
      "blogPost": [
        {
          "@type": "BlogPosting",
          "author": {
            "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
          },
          "datePublished": "2026-11-28",
          "headline": "Before You Book a Flat, Do Just This One Direction Check — How to Check Your Home's Direction Correctly",
          "url": "https://www.ecovastuspaces.com/blog/flat-direction-check"
        },
        {
          "@type": "BlogPosting",
          "author": {
            "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
          },
          "datePublished": "2026-11-27",
          "headline": "In Which Direction Should the Mandir Be in Your Home?",
          "url": "https://www.ecovastuspaces.com/blog/mandir-direction"
        },
        {
          "@type": "BlogPosting",
          "author": {
            "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
          },
          "datePublished": "2026-11-26",
          "headline": "How to Choose a Vastu Consultant in Punjab?",
          "url": "https://www.ecovastuspaces.com/blog/choose-vastu-consultant-punjab"
        },
        {
          "@type": "BlogPosting",
          "author": {
            "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
          },
          "datePublished": "2026-11-25",
          "headline": "South Facing House Vastu — Myths, Facts and a Practical Guide",
          "url": "https://www.ecovastuspaces.com/blog/south-facing-house"
        }
      ],
      "inLanguage": [
        "en",
        "hi"
      ],
      "name": "EcoVastu Spaces — Vastu Knowledge Hub",
      "publisher": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "url": "https://www.ecovastuspaces.com/blog"
    },
    {
      "@id": "https://www.ecovastuspaces.com/#faq",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases, no. The first effort is through furniture placement, colours and small adjustments. Demolition is suggested only when there is no other way — and only after explaining it fully first."
          },
          "name": "Will I need demolition for Vastu?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Send your home's map and photos on WhatsApp — you get the direction reading and report online. If needed, an on-site visit can also be arranged."
          },
          "name": "Can the consultation be done online?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Based on the plot's direction and size, a Vastu grid is made first, then a detailed map with modern technology — so the kitchen, bedroom, pooja and entrance all fall in their right directions."
          },
          "name": "How is a new home's map made with Vastu?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not on its own. Direction is only one part of the check — the entrance's exact pada, natural light, ventilation, shading and room planning matter just as much, which is why two south-facing homes can feel completely different. Decide only after a proper direction and layout check, not on direction alone."
          },
          "name": "Is a south-facing house bad as per Vastu?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The fee depends on the type and size of the space — separate for home, office and factory. WhatsApp your details, and the exact fee will be shared clearly upfront. Call: +91 77107 88800."
          },
          "name": "What is the consultation fee?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our advice — no. A deity's place is in the temple with respect, not on the gate, where the photo faces sun, rain and dust. For the gate, Shubh-Labh, Swastik or Om are considered right."
          },
          "name": "Is it right to put photos of deities on the main gate?"
        },
        {
          "@type": "Question",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "EcoVastu Spaces offers on-site consultation across Punjab, Haryana, Himachal Pradesh and the Tricity, and online consultation anywhere in India and abroad — send your home's map and photos on WhatsApp to book. Call: +91 77107 88800."
          },
          "name": "Which areas do you serve, and how do I book?"
        }
      ]
    }
  ]
};
export const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": "https://www.ecovastuspaces.com/about#webpage",
      "@type": "AboutPage",
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "breadcrumb": {
        "@id": "https://www.ecovastuspaces.com/about#breadcrumb"
      },
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "mainEntity": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "name": "About EcoVastu Spaces | Vastu Consultancy in Punjab — Rajiv Garg",
      "url": "https://www.ecovastuspaces.com/about"
    },
    {
      "@id": "https://www.ecovastuspaces.com/about#breadcrumb",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "item": "https://www.ecovastuspaces.com/",
          "name": "Home",
          "position": 1
        },
        {
          "@type": "ListItem",
          "item": "https://www.ecovastuspaces.com/about",
          "name": "About",
          "position": 2
        }
      ]
    },
    {
      "@id": "https://www.ecovastuspaces.com/#rajiv-garg",
      "@type": "Person",
      "description": "Diploma in Civil Engineering. 30+ years of practice. Backed by a family legacy in design and construction since 1968.",
      "jobTitle": "Principal Consultant",
      "name": "Rajiv Garg",
      "url": "https://www.ecovastuspaces.com/about",
      "worksFor": {
        "@id": "https://www.ecovastuspaces.com/#business"
      }
    },
    {
      "@id": "https://www.ecovastuspaces.com/#geeta-garg",
      "@type": "Person",
      "description": "Diploma in Interior Design. Leads the interior design work and looks after client coordination and follow-up.",
      "jobTitle": "Interior Designer",
      "name": "Geeta Garg",
      "url": "https://www.ecovastuspaces.com/about",
      "worksFor": {
        "@id": "https://www.ecovastuspaces.com/#business"
      }
    }
  ]
};

export const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": "https://www.ecovastuspaces.com/services#webpage",
      "@type": "WebPage",
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "breadcrumb": {
        "@id": "https://www.ecovastuspaces.com/services#breadcrumb"
      },
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "mainEntity": {
        "@id": "https://www.ecovastuspaces.com/services#servicelist"
      },
      "name": "Vastu Services | EcoVastu Spaces — Consultation, House Maps, Interiors, Design + Build",
      "url": "https://www.ecovastuspaces.com/services"
    },
    {
      "@id": "https://www.ecovastuspaces.com/services#breadcrumb",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "item": "https://www.ecovastuspaces.com/",
          "name": "Home",
          "position": 1
        },
        {
          "@type": "ListItem",
          "item": "https://www.ecovastuspaces.com/services",
          "name": "Services",
          "position": 2
        }
      ]
    },
    {
      "@id": "https://www.ecovastuspaces.com/services#servicelist",
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "item": {
            "@type": "Service",
            "areaServed": [
              "Punjab",
              "Haryana",
              "Himachal Pradesh",
              "Chandigarh Tricity",
              "Worldwide (online)"
            ],
            "description": "A complete Vastu check of the home, office or factory you already use — all 16 directions with an exact degree reading, room-by-room advice and a clear written report.",
            "name": "Vastu Consultation",
            "provider": {
              "@id": "https://www.ecovastuspaces.com/#business"
            }
          },
          "position": 1
        },
        {
          "@type": "ListItem",
          "item": {
            "@type": "Service",
            "areaServed": [
              "Punjab",
              "Haryana",
              "Himachal Pradesh",
              "Chandigarh Tricity",
              "Worldwide (online)"
            ],
            "description": "A new home's map made before construction, on the Vastu grid of your plot's direction and size — entrance on the correct pada, kitchen, bedroom, pooja and toilet in their right zones.",
            "name": "Vastu House Maps",
            "provider": {
              "@id": "https://www.ecovastuspaces.com/#business"
            }
          },
          "position": 2
        },
        {
          "@type": "ListItem",
          "item": {
            "@type": "Service",
            "areaServed": [
              "Punjab",
              "Haryana",
              "Himachal Pradesh",
              "Chandigarh Tricity"
            ],
            "description": "Interiors that balance Vastu, premium looks and everyday comfort — one room or the whole home.",
            "name": "Interior Design",
            "provider": {
              "@id": "https://www.ecovastuspaces.com/#business"
            }
          },
          "position": 3
        },
        {
          "@type": "ListItem",
          "item": {
            "@type": "Service",
            "areaServed": [
              "Punjab",
              "Haryana",
              "Himachal Pradesh",
              "Chandigarh Tricity"
            ],
            "description": "One team from design to construction — map, interiors and execution together, with Vastu held at every stage.",
            "name": "Design + Build",
            "provider": {
              "@id": "https://www.ecovastuspaces.com/#business"
            }
          },
          "position": 4
        }
      ],
      "name": "EcoVastu Spaces Services"
    }
  ]
};

export const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": "https://www.ecovastuspaces.com/contact#webpage",
      "@type": "ContactPage",
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "breadcrumb": {
        "@id": "https://www.ecovastuspaces.com/contact#breadcrumb"
      },
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "name": "Contact EcoVastu Spaces | Call or WhatsApp +91 77107 88800",
      "url": "https://www.ecovastuspaces.com/contact"
    },
    {
      "@id": "https://www.ecovastuspaces.com/contact#breadcrumb",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "item": "https://www.ecovastuspaces.com/",
          "name": "Home",
          "position": 1
        },
        {
          "@type": "ListItem",
          "item": "https://www.ecovastuspaces.com/contact",
          "name": "Contact",
          "position": 2
        }
      ]
    }
  ]
};

export const storiesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.ecovastuspaces.com/stories#webpage",
      "url": "https://www.ecovastuspaces.com/stories",
      "name": "Client Stories | EcoVastu Spaces",
      "isPartOf": {
        "@id": "https://www.ecovastuspaces.com/#website"
      },
      "about": {
        "@id": "https://www.ecovastuspaces.com/#business"
      },
      "breadcrumb": {
        "@id": "https://www.ecovastuspaces.com/stories#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://www.ecovastuspaces.com/stories#storylist"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.ecovastuspaces.com/stories#breadcrumb",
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
          "name": "Client Stories",
          "item": "https://www.ecovastuspaces.com/stories"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://www.ecovastuspaces.com/stories#storylist",
      "name": "EcoVastu Spaces Client Stories",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Barnala ke bane ghar ka Vastu check — bina tod-phod",
          "url": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Kitchen and toilet on one common wall",
          "url": "https://www.ecovastuspaces.com/stories/kitchen-toilet-wall"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "A South entrance on the wrong pada",
          "url": "https://www.ecovastuspaces.com/stories/south-entrance-pada"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Master bedroom and safe in the wrong zones",
          "url": "https://www.ecovastuspaces.com/stories/bedroom-safe-zones"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Mandir in the wrong corner",
          "url": "https://www.ecovastuspaces.com/stories/mandir-corner"
        }
      ]
    }
  ]
};

export const storyJsonLd = {
  "barnala-bane-ghar-vastu-check": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check#article",
        "headline": "Barnala ke bane ghar ka Vastu check — bina tod-phod",
        "description": "Barnala ke bane ghar ka Vastu check bina tod-phod: exact direction measurement, practical remedies, client Vipan Goyal ke shabdon mein. EcoVastu Spaces, 30+ years.",
        "url": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check",
        "author": {
          "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
        },
        "publisher": {
          "@id": "https://www.ecovastuspaces.com/#business"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check"
        },
        "about": {
          "@type": "Service",
          "name": "Vastu Consultation",
          "provider": {
            "@id": "https://www.ecovastuspaces.com/#business"
          }
        },
        "inLanguage": [
          "en",
          "hi"
        ],
        "breadcrumb": {
          "@id": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check#breadcrumb",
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
            "name": "Client Stories",
            "item": "https://www.ecovastuspaces.com/stories"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Barnala ke bane ghar ka Vastu check — bina tod-phod",
            "item": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check"
          }
        ]
      }
    ]
  },
  "kitchen-toilet-wall": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.ecovastuspaces.com/stories/kitchen-toilet-wall#article",
        "headline": "Kitchen and toilet on one common wall",
        "description": "In this built home, the kitchen and the toilet shared a single common wall — a layout the family had been worried about since moving in.",
        "url": "https://www.ecovastuspaces.com/stories/kitchen-toilet-wall",
        "author": {
          "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
        },
        "publisher": {
          "@id": "https://www.ecovastuspaces.com/#business"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.ecovastuspaces.com/stories/kitchen-toilet-wall"
        },
        "about": {
          "@type": "Service",
          "name": "Vastu Consultation",
          "provider": {
            "@id": "https://www.ecovastuspaces.com/#business"
          }
        },
        "inLanguage": [
          "en",
          "hi"
        ],
        "breadcrumb": {
          "@id": "https://www.ecovastuspaces.com/stories/kitchen-toilet-wall#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/stories/kitchen-toilet-wall#breadcrumb",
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
            "name": "Client Stories",
            "item": "https://www.ecovastuspaces.com/stories"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Kitchen and toilet on one common wall",
            "item": "https://www.ecovastuspaces.com/stories/kitchen-toilet-wall"
          }
        ]
      }
    ]
  },
  "south-entrance-pada": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.ecovastuspaces.com/stories/south-entrance-pada#article",
        "headline": "A South entrance on the wrong pada",
        "description": "A buyer liked a South-facing home but was being told by everyone around him to reject it outright, only because it faced South.",
        "url": "https://www.ecovastuspaces.com/stories/south-entrance-pada",
        "author": {
          "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
        },
        "publisher": {
          "@id": "https://www.ecovastuspaces.com/#business"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.ecovastuspaces.com/stories/south-entrance-pada"
        },
        "about": {
          "@type": "Service",
          "name": "Vastu Consultation",
          "provider": {
            "@id": "https://www.ecovastuspaces.com/#business"
          }
        },
        "inLanguage": [
          "en",
          "hi"
        ],
        "breadcrumb": {
          "@id": "https://www.ecovastuspaces.com/stories/south-entrance-pada#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/stories/south-entrance-pada#breadcrumb",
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
            "name": "Client Stories",
            "item": "https://www.ecovastuspaces.com/stories"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "A South entrance on the wrong pada",
            "item": "https://www.ecovastuspaces.com/stories/south-entrance-pada"
          }
        ]
      }
    ]
  },
  "bedroom-safe-zones": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.ecovastuspaces.com/stories/bedroom-safe-zones#article",
        "headline": "Master bedroom and safe in the wrong zones",
        "description": "In this home, the couple's bedroom was being used in the North-East of the house, and the safe was kept in a light, high-movement zone — the opposite of…",
        "url": "https://www.ecovastuspaces.com/stories/bedroom-safe-zones",
        "author": {
          "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
        },
        "publisher": {
          "@id": "https://www.ecovastuspaces.com/#business"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.ecovastuspaces.com/stories/bedroom-safe-zones"
        },
        "about": {
          "@type": "Service",
          "name": "Vastu Consultation",
          "provider": {
            "@id": "https://www.ecovastuspaces.com/#business"
          }
        },
        "inLanguage": [
          "en",
          "hi"
        ],
        "breadcrumb": {
          "@id": "https://www.ecovastuspaces.com/stories/bedroom-safe-zones#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/stories/bedroom-safe-zones#breadcrumb",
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
            "name": "Client Stories",
            "item": "https://www.ecovastuspaces.com/stories"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Master bedroom and safe in the wrong zones",
            "item": "https://www.ecovastuspaces.com/stories/bedroom-safe-zones"
          }
        ]
      }
    ]
  },
  "mandir-corner": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.ecovastuspaces.com/stories/mandir-corner#article",
        "headline": "Mandir in the wrong corner",
        "description": "In this built home, the family had fixed the mandir in one corner after hearing just one direction's name — without checking the home's full plan.",
        "url": "https://www.ecovastuspaces.com/stories/mandir-corner",
        "author": {
          "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
        },
        "publisher": {
          "@id": "https://www.ecovastuspaces.com/#business"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.ecovastuspaces.com/stories/mandir-corner"
        },
        "about": {
          "@type": "Service",
          "name": "Vastu Consultation",
          "provider": {
            "@id": "https://www.ecovastuspaces.com/#business"
          }
        },
        "inLanguage": [
          "en",
          "hi"
        ],
        "breadcrumb": {
          "@id": "https://www.ecovastuspaces.com/stories/mandir-corner#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/stories/mandir-corner#breadcrumb",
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
            "name": "Client Stories",
            "item": "https://www.ecovastuspaces.com/stories"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Mandir in the wrong corner",
            "item": "https://www.ecovastuspaces.com/stories/mandir-corner"
          }
        ]
      }
    ]
  }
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
      "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
    },
    "publisher": {
      "@id": "https://www.ecovastuspaces.com/#business"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/flat-direction-check"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ],
    "@id": "https://www.ecovastuspaces.com/blog/flat-direction-check#article",
    "url": "https://www.ecovastuspaces.com/blog/flat-direction-check",
    "breadcrumb": {
      "@type": "BreadcrumbList",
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
          "name": "Vastu Knowledge Hub",
          "item": "https://www.ecovastuspaces.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Before You Book a Flat, Do Just This One Direction Check",
          "item": "https://www.ecovastuspaces.com/blog/flat-direction-check"
        }
      ]
    }
  },
  "mandir-direction": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "In Which Direction Should the Mandir Be in Your Home?",
    "description": "Plan, centre & the space around the mandir — not a name alone",
    "datePublished": "2026-11-27",
    "dateModified": "2026-12-02",
    "author": {
      "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
    },
    "publisher": {
      "@id": "https://www.ecovastuspaces.com/#business"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/mandir-direction"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ],
    "@id": "https://www.ecovastuspaces.com/blog/mandir-direction#article",
    "url": "https://www.ecovastuspaces.com/blog/mandir-direction",
    "breadcrumb": {
      "@type": "BreadcrumbList",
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
          "name": "Vastu Knowledge Hub",
          "item": "https://www.ecovastuspaces.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "In Which Direction Should the Mandir Be in Your Home?",
          "item": "https://www.ecovastuspaces.com/blog/mandir-direction"
        }
      ]
    }
  },
  "choose-vastu-consultant-punjab": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "How to Choose a Vastu Consultant in Punjab?",
    "description": "Site visit, written report & senior expert — the full checklist",
    "datePublished": "2026-11-26",
    "dateModified": "2026-12-02",
    "author": {
      "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
    },
    "publisher": {
      "@id": "https://www.ecovastuspaces.com/#business"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/choose-vastu-consultant-punjab"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ],
    "@id": "https://www.ecovastuspaces.com/blog/choose-vastu-consultant-punjab#article",
    "url": "https://www.ecovastuspaces.com/blog/choose-vastu-consultant-punjab",
    "breadcrumb": {
      "@type": "BreadcrumbList",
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
          "name": "Vastu Knowledge Hub",
          "item": "https://www.ecovastuspaces.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "How to Choose a Vastu Consultant in Punjab?",
          "item": "https://www.ecovastuspaces.com/blog/choose-vastu-consultant-punjab"
        }
      ]
    }
  },
  "south-facing-house": {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "South Facing House Vastu — Myths, Facts and a Practical Guide",
    "description": "Why direction alone never decides — and what actually does",
    "datePublished": "2026-11-25",
    "dateModified": "2026-12-02",
    "author": {
      "@id": "https://www.ecovastuspaces.com/#rajiv-garg"
    },
    "publisher": {
      "@id": "https://www.ecovastuspaces.com/#business"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/blog/south-facing-house"
    },
    "image": "https://www.ecovastuspaces.com/images/hero.webp",
    "inLanguage": [
      "en",
      "hi"
    ],
    "@id": "https://www.ecovastuspaces.com/blog/south-facing-house#article",
    "url": "https://www.ecovastuspaces.com/blog/south-facing-house",
    "breadcrumb": {
      "@type": "BreadcrumbList",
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
          "name": "Vastu Knowledge Hub",
          "item": "https://www.ecovastuspaces.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "South Facing House Vastu — Myths, Facts and a Practical Guide",
          "item": "https://www.ecovastuspaces.com/blog/south-facing-house"
        }
      ]
    }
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
