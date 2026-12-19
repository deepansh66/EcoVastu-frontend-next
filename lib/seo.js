// Shared SEO helpers + JSON-LD copied from the approved preview <head>.
// Homepage graph: only change vs the preview is data-URI image/logo -> absolute URLs.
export const SITE_URL = "https://www.ecovastuspaces.com";
export const HERO_IMAGE = "https://www.ecovastuspaces.com/images/hero.webp";
export const HOME_TITLE = "Vastu Consultant in Punjab | EcoVastu Spaces";
export const HOME_DESC = "Vastu consultation, house maps and interiors in Punjab, Haryana, Himachal and Tricity — practical remedies first, no unnecessary demolition. +91 77107 88800.";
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
              "description": "One team from design to construction — map, interiors and execution together, with the design followed through construction.",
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
          "datePublished": "2026-12-13",
          "headline": "Chandigarh / Tricity Ready Home Vastu Check — Without Unnecessary Demolition",
          "url": "https://www.ecovastuspaces.com/blog/chandigarh-ready-home-vastu-check"
        },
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
        },
        {
          "@type": "Question",
          "name": "My home is already built and the kitchen or toilet is in the wrong direction — can it be corrected without demolition?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most built homes, the first step is without any demolition. If the kitchen is in the wrong direction, the position of the gas stove, the direction you face while cooking, the sink position and light colours make a real difference. If a toilet is in the wrong direction, keeping its door closed, using light colours and keeping it clean is the first step. Demolition is the last option, not the first. You can send your house plan on WhatsApp and ask what can be changed in your home without breaking anything."
          }
        },
        {
          "@type": "Question",
          "name": "The flat is builder-made or it is a rented home and walls cannot move — what can still be changed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Even when walls cannot move, a lot can still change — the bed position and sleeping direction, the pooja place, the study table, the gas position, which side heavy items are kept on, and colours. These small things make the biggest difference in daily living. In a rented home too, all of this can be done without the owner's permission."
          }
        },
        {
          "@type": "Question",
          "name": "We have only one room — sleeping, pooja and cooking are all in it. What should we do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In a small home, everything cannot have a separate room, and that is completely normal. Think of the room in parts — a small pooja place in the north-east corner, cooking towards the south-east side, and the sleeping place towards the south-west side. A curtain or a small shelf to separate the parts helps. When space is small, cleanliness, air and light come first."
          }
        },
        {
          "@type": "Question",
          "name": "There is a staircase or toilet right in front of the main door — what can we do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This situation is found in many homes, and it does not mean the house is wrongly built. First see where the eye goes straight when the door opens. A light curtain, a small partition or a plant in between makes the entry feel clear and pleasant. If a toilet faces the main door, keeping its door closed is the easiest first step."
          }
        },
        {
          "@type": "Question",
          "name": "The kitchen cannot be made in the south-east — which is the next suitable place, and where should the gas and sink go?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If the south-east is not possible, the north-west is considered the next suitable place for the kitchen. Wherever the kitchen is, place the gas stove so that you face east while cooking. Keep the sink at some distance from the gas, not right next to it. The fridge is better kept towards the south or west wall."
          }
        },
        {
          "@type": "Question",
          "name": "Our plot is uneven or cut in shape — can a house be built on it, and how do we find its direction?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A house can be built even on an uneven or cut plot; the plan just needs more thought. First find the true direction with a compass — stand on the road side of the plot and see which way it faces. Then keep the main part of the house in a regular shape and leave the cut part for a courtyard, parking or plants. Getting a plan drawn before buying the plot is the safest step."
          }
        },
        {
          "@type": "Question",
          "name": "While buying a flat, what should we check — the building gate or our own flat's door?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look at both, but give the most importance to your own flat — which direction the main door opens in, where the kitchen and master bedroom are, and whether a toilet sits in the north-east. The building gate affects daily living far less than the layout inside the flat. Before buying, it is wise to get the flat plan checked with directions."
          }
        },
        {
          "@type": "Question",
          "name": "Which way should the head be while sleeping? There is a mirror in front of the bed — must it be removed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sleeping with the head towards the south or east is considered suitable; keeping the head towards the north is generally avoided. A large mirror facing the bed can disturb sleep at night — moving it to another wall or covering it at night is an easy solution. Both of these can be changed without expense and without any demolition."
          }
        },
        {
          "@type": "Question",
          "name": "Every video gives different advice — how do we decide what is right? Must every rule be followed 100%?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every home is different, so the same advice does not fit every house — that is why videos seem to say different things. Following every rule 100% is not possible in a built home, and it is not necessary either. If the main points are right — the main door position, kitchen, master bedroom, toilets and the centre of the house — the home works well. Rajiv Garg, Principal Consultant, with 30+ years of experience, first looks at your home's real condition and then suggests only what can actually be done in your home."
          }
        },
        {
          "@type": "Question",
          "name": "The staircase is in the wrong direction or the centre of the house is blocked — what can be done now?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Do not panic and do not start breaking anything. First, keep the centre of the house as open and light as possible — remove heavy storage from there and keep the passage clear for air and light. If the staircase is already built, its use, lighting and the space below it can be planned better; shifting a staircase is a big decision taken only after seeing the full plan. In most homes, small changes around the centre make daily living feel better without demolition."
          }
        },
        {
          "@type": "Question",
          "name": "There is no space for a pooja room in the north-east — where should we keep it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A separate pooja room is not compulsory. A small, clean pooja place on the east or north side of the living area, kept at a respectful height and away from the toilet wall, works well in most homes. Avoid keeping it on the floor, under the staircase, or right next to the toilet. In a small home, a neat wall shelf with a curtain or door keeps the place peaceful and separate."
          }
        },
        {
          "@type": "Question",
          "name": "Our plot is west-facing — how should the house be planned and where should the main door go?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A west-facing plot can make a very good home; it only needs the right planning. The exact position of the main door on the west side matters more than the facing alone. Keep the south-west heavy with the master bedroom or store, plan the kitchen in the south-east or north-west, and give shade and ventilation special attention because of the afternoon sun. Decide the door position only after a direction and layout check of the full plot."
          }
        },
        {
          "@type": "Question",
          "name": "In a shop, where should the cash counter be and which way should we sit?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most shops, the owner sitting facing east or north, with the cash counter towards the south or south-west side of the shop, is considered suitable. Keep the entrance clear and welcoming, heavy stock towards the south and west walls, and daily movement easy for customers. The right arrangement depends on the shop's shape and road side, so the layout should be checked before fixing the counter permanently."
          }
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
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Patiala mein construction se pehle Vastu planning — map pehle, deewar baad mein",
          "url": "https://www.ecovastuspaces.com/stories/patiala-naya-ghar-vastu-map"
        }
      ]
    }
  ]
};

export const storyJsonLd = {
  "patiala-naya-ghar-vastu-map": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.ecovastuspaces.com/stories/patiala-naya-ghar-vastu-map#article",
        "headline": "Patiala mein construction se pehle Vastu planning — map pehle, deewar baad mein",
        "description": "Patiala ke south-facing plot par naya ghar Vastu ke according plan kiya gaya — entrance correct pad par, kitchen South-East, master bedroom South-West. Client Pawan Kumar ka Google review bhi story mein hai.",
        "url": "https://www.ecovastuspaces.com/stories/patiala-naya-ghar-vastu-map",
        "image": "https://www.ecovastuspaces.com/images/patiala-naya-ghar-vastu-map.webp",
        "author": { "@id": "https://www.ecovastuspaces.com/#rajiv-garg" },
        "publisher": { "@id": "https://www.ecovastuspaces.com/#business" },
        "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.ecovastuspaces.com/stories/patiala-naya-ghar-vastu-map" },
        "about": {
          "@type": "Service",
          "name": "Vastu House Maps",
          "provider": { "@id": "https://www.ecovastuspaces.com/#business" }
        },
        "inLanguage": ["en", "hi"],
        "breadcrumb": { "@id": "https://www.ecovastuspaces.com/stories/patiala-naya-ghar-vastu-map#breadcrumb" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/stories/patiala-naya-ghar-vastu-map#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ecovastuspaces.com/" },
          { "@type": "ListItem", "position": 2, "name": "Client Stories", "item": "https://www.ecovastuspaces.com/stories" },
          { "@type": "ListItem", "position": 3, "name": "Patiala mein construction se pehle Vastu planning — map pehle, deewar baad mein", "item": "https://www.ecovastuspaces.com/stories/patiala-naya-ghar-vastu-map" }
        ]
      }
    ]
  },
  "barnala-bane-ghar-vastu-check": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.ecovastuspaces.com/stories/barnala-bane-ghar-vastu-check#article",
        "headline": "Barnala ke bane ghar ka Vastu check — bina tod-phod",
        "description": "Barnala ke bane ghar ka Vastu check bina tod-phod: exact direction measurement, practical remedies, client ke words mein. EcoVastu Spaces, 30+ years.",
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
    },
    {
      "@type": "Question",
      "name": "My home is already built and the kitchen or toilet is in the wrong direction — can it be corrected without demolition?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In most built homes, the first step is without any demolition. If the kitchen is in the wrong direction, the position of the gas stove, the direction you face while cooking, the sink position and light colours make a real difference. If a toilet is in the wrong direction, keeping its door closed, using light colours and keeping it clean is the first step. Demolition is the last option, not the first. You can send your house plan on WhatsApp and ask what can be changed in your home without breaking anything."
      }
    },
    {
      "@type": "Question",
      "name": "The flat is builder-made or it is a rented home and walls cannot move — what can still be changed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Even when walls cannot move, a lot can still change — the bed position and sleeping direction, the pooja place, the study table, the gas position, which side heavy items are kept on, and colours. These small things make the biggest difference in daily living. In a rented home too, all of this can be done without the owner's permission."
      }
    },
    {
      "@type": "Question",
      "name": "We have only one room — sleeping, pooja and cooking are all in it. What should we do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In a small home, everything cannot have a separate room, and that is completely normal. Think of the room in parts — a small pooja place in the north-east corner, cooking towards the south-east side, and the sleeping place towards the south-west side. A curtain or a small shelf to separate the parts helps. When space is small, cleanliness, air and light come first."
      }
    },
    {
      "@type": "Question",
      "name": "There is a staircase or toilet right in front of the main door — what can we do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "This situation is found in many homes, and it does not mean the house is wrongly built. First see where the eye goes straight when the door opens. A light curtain, a small partition or a plant in between makes the entry feel clear and pleasant. If a toilet faces the main door, keeping its door closed is the easiest first step."
      }
    },
    {
      "@type": "Question",
      "name": "The kitchen cannot be made in the south-east — which is the next suitable place, and where should the gas and sink go?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If the south-east is not possible, the north-west is considered the next suitable place for the kitchen. Wherever the kitchen is, place the gas stove so that you face east while cooking. Keep the sink at some distance from the gas, not right next to it. The fridge is better kept towards the south or west wall."
      }
    },
    {
      "@type": "Question",
      "name": "Our plot is uneven or cut in shape — can a house be built on it, and how do we find its direction?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A house can be built even on an uneven or cut plot; the plan just needs more thought. First find the true direction with a compass — stand on the road side of the plot and see which way it faces. Then keep the main part of the house in a regular shape and leave the cut part for a courtyard, parking or plants. Getting a plan drawn before buying the plot is the safest step."
      }
    },
    {
      "@type": "Question",
      "name": "While buying a flat, what should we check — the building gate or our own flat's door?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Look at both, but give the most importance to your own flat — which direction the main door opens in, where the kitchen and master bedroom are, and whether a toilet sits in the north-east. The building gate affects daily living far less than the layout inside the flat. Before buying, it is wise to get the flat plan checked with directions."
      }
    },
    {
      "@type": "Question",
      "name": "Which way should the head be while sleeping? There is a mirror in front of the bed — must it be removed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sleeping with the head towards the south or east is considered suitable; keeping the head towards the north is generally avoided. A large mirror facing the bed can disturb sleep at night — moving it to another wall or covering it at night is an easy solution. Both of these can be changed without expense and without any demolition."
      }
    },
    {
      "@type": "Question",
      "name": "Every video gives different advice — how do we decide what is right? Must every rule be followed 100%?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every home is different, so the same advice does not fit every house — that is why videos seem to say different things. Following every rule 100% is not possible in a built home, and it is not necessary either. If the main points are right — the main door position, kitchen, master bedroom, toilets and the centre of the house — the home works well. Rajiv Garg, Principal Consultant, with 30+ years of experience, first looks at your home's real condition and then suggests only what can actually be done in your home."
      }
    },
    {
      "@type": "Question",
      "name": "The staircase is in the wrong direction or the centre of the house is blocked — what can be done now?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Do not panic and do not start breaking anything. First, keep the centre of the house as open and light as possible — remove heavy storage from there and keep the passage clear for air and light. If the staircase is already built, its use, lighting and the space below it can be planned better; shifting a staircase is a big decision taken only after seeing the full plan. In most homes, small changes around the centre make daily living feel better without demolition."
      }
    },
    {
      "@type": "Question",
      "name": "There is no space for a pooja room in the north-east — where should we keep it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A separate pooja room is not compulsory. A small, clean pooja place on the east or north side of the living area, kept at a respectful height and away from the toilet wall, works well in most homes. Avoid keeping it on the floor, under the staircase, or right next to the toilet. In a small home, a neat wall shelf with a curtain or door keeps the place peaceful and separate."
      }
    },
    {
      "@type": "Question",
      "name": "Our plot is west-facing — how should the house be planned and where should the main door go?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A west-facing plot can make a very good home; it only needs the right planning. The exact position of the main door on the west side matters more than the facing alone. Keep the south-west heavy with the master bedroom or store, plan the kitchen in the south-east or north-west, and give shade and ventilation special attention because of the afternoon sun. Decide the door position only after a direction and layout check of the full plot."
      }
    },
    {
      "@type": "Question",
      "name": "In a shop, where should the cash counter be and which way should we sit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In most shops, the owner sitting facing east or north, with the cash counter towards the south or south-west side of the shop, is considered suitable. Keep the entrance clear and welcoming, heavy stock towards the south and west walls, and daily movement easy for customers. The right arrangement depends on the shop's shape and road side, so the layout should be checked before fixing the counter permanently."
      }
    }
  ]
};
export const blogJsonLd = {
  "flat-direction-check": {
    "@context": "https://schema.org",
    "@graph": [
      {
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
      {
        "@type": "FAQPage",
        "@id": "https://www.ecovastuspaces.com/blog/flat-direction-check#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can I check the direction with my phone compass?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A phone compass alone can mislead. The reading should be taken from the centre, in degrees, and cross-checked twice before any conclusion."
            }
          },
          {
            "@type": "Question",
            "name": "When should the direction check be done?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Before paying the booking amount, so the decision rests on a correct reading, not on a direction name alone."
            }
          },
          {
            "@type": "Question",
            "name": "Does a wrong pada mean rejecting the flat?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not automatically. The entrance pada is one part of the full check; the complete plan decides the next step."
            }
          }
        ]
      }
    ]
  },
  "mandir-direction": {
    "@context": "https://schema.org",
    "@graph": [
      {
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
        "image": "https://www.ecovastuspaces.com/images/blog-mandir-luxury-v3.webp",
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
      {
        "@type": "FAQPage",
        "@id": "https://www.ecovastuspaces.com/blog/mandir-direction#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can the mandir be placed in any corner?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. The mandir's place is decided by looking at the home's plan, centre and the surrounding space. Making any empty corner the mandir is not the right decision."
            }
          },
          {
            "@type": "Question",
            "name": "Is demolition necessary to move the mandir?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not every time. First it is checked where the real difficulty is. Many times, a better arrangement is possible without demolition."
            }
          }
        ]
      }
    ]
  },
  "choose-vastu-consultant-punjab": {
    "@context": "https://schema.org",
    "@graph": [
      {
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
        "image": "https://www.ecovastuspaces.com/images/blog-consultant-luxury-v3.webp",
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
      {
        "@type": "FAQPage",
        "@id": "https://www.ecovastuspaces.com/blog/choose-vastu-consultant-punjab#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Should the consultant visit the site?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. A correct check needs the actual site, exact direction measurement and the full plan — not guesswork from a direction name."
            }
          },
          {
            "@type": "Question",
            "name": "Will I get the findings in writing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ask for a written report, so every finding and every suggested change, with its reason, stays clear later."
            }
          },
          {
            "@type": "Question",
            "name": "Does every correction need demolition?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Practical remedies come first; demolition is the last option and only with your consent."
            }
          }
        ]
      }
    ]
  },
  "south-facing-house": {
    "@context": "https://schema.org",
    "@graph": [
      {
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
        "image": "https://www.ecovastuspaces.com/images/blog-south-luxury-v3.webp",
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
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.ecovastuspaces.com/blog/south-facing-house#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is a South facing house always bad?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Direction alone never decides; the entrance pada, plan, centre and surroundings decide the assessment."
            }
          },
          {
            "@type": "Question",
            "name": "What should I check before buying a South facing property?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Check the exact direction in degrees, the entrance pada and the full plan before paying any booking amount."
            }
          },
          {
            "@type": "Question",
            "name": "Can a South facing home be corrected without demolition?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Many corrections are done at usage and placement level first; demolition is the last option, only with consent."
            }
          }
        ]
      }
    ]
  },
  "chandigarh-ready-home-vastu-check": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.ecovastuspaces.com/blog/chandigarh-ready-home-vastu-check#article",
        "headline": "Chandigarh / Tricity Ready Home Vastu Check — Without Unnecessary Demolition",
        "description": "Searching for a Vastu consultant near you in Chandigarh, Mohali or Panchkula? How a ready home or flat is checked first without demolition — main door, kitchen, toilet, bedroom and centre. Rajiv Garg, Principal Consultant, 30+ years. WhatsApp +91 77107 88800.",
        "datePublished": "2026-12-13",
        "dateModified": "2026-12-13",
        "author": {
          "@type": "Person",
          "@id": "https://www.ecovastuspaces.com/#rajiv-garg",
          "name": "Rajiv Garg",
          "jobTitle": "Principal Consultant",
          "worksFor": {
            "@id": "https://www.ecovastuspaces.com/#business"
          }
        },
        "publisher": {
          "@id": "https://www.ecovastuspaces.com/#business"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.ecovastuspaces.com/blog/chandigarh-ready-home-vastu-check"
        },
        "image": {
          "@type": "ImageObject",
          "url": "https://www.ecovastuspaces.com/images/blog-chandigarh-luxury-v3.webp",
          "caption": "Illustrative ready-home living room design concept"
        },
        "inLanguage": [
          "en",
          "hi"
        ],
        "url": "https://www.ecovastuspaces.com/blog/chandigarh-ready-home-vastu-check",
        "isPartOf": {
          "@id": "https://www.ecovastuspaces.com/blog#blog"
        },
        "about": {
          "@id": "https://www.ecovastuspaces.com/#business"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.ecovastuspaces.com/blog/chandigarh-ready-home-vastu-check#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can a ready home Vastu check be done without demolition?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. First the main door, kitchen, toilet, bedroom and the centre of the home are checked. Most changes are made through the place of the bed, gas, pooja and heavy items."
            }
          },
          {
            "@type": "Question",
            "name": "Mine is a flat, nothing can change. Then what is the use of a check?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In a flat too, the place of the bed, the sleeping direction, the pooja place, the table direction and colours can change. These are the things that affect daily shanti the most."
            }
          },
          {
            "@type": "Question",
            "name": "Is the check done by coming to the site in Chandigarh?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, the check is done on site in the Tricity. On-site service is also available in Punjab, Haryana and Himachal Pradesh, and an online check can be done from anywhere in India and abroad."
            }
          },
          {
            "@type": "Question",
            "name": "What should I send for the check?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A photo of the map with the road side marked, and photos of the main door, kitchen, toilet and bedroom. WhatsApp: +91 77107 88800."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/blog/chandigarh-ready-home-vastu-check#breadcrumb",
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
            "name": "Chandigarh / Tricity Ready Home Vastu Check — Without Unnecessary Demolition",
            "item": "https://www.ecovastuspaces.com/blog/chandigarh-ready-home-vastu-check"
          }
        ]
      }
    ]
  }  ,
  "kitchen-vastu-builder-flats-chandigarh-tricity": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": "https://www.ecovastuspaces.com/blog/kitchen-vastu-builder-flats-chandigarh-tricity#article",
        "headline": "Kitchen Vastu for Builder Flats in Chandigarh & Tricity",
        "description": "Kitchen direction for builder flats in Chandigarh, Mohali, Panchkula and Zirakpur — South-East best, North-West second option, gas stove, sink, fridge and light-ventilation checked without unnecessary breakage. Rajiv Garg, CEO & Principal Consultant, 30+ years. WhatsApp +91 77107 88800.",
        "datePublished": "2026-12-19",
        "dateModified": "2026-12-19",
        "author": {
          "@type": "Person",
          "@id": "https://www.ecovastuspaces.com/#rajiv-garg",
          "name": "Rajiv Garg",
          "jobTitle": "CEO & Principal Consultant",
          "worksFor": {
            "@id": "https://www.ecovastuspaces.com/#business"
          }
        },
        "publisher": {
          "@id": "https://www.ecovastuspaces.com/#business"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.ecovastuspaces.com/blog/kitchen-vastu-builder-flats-chandigarh-tricity"
        },
        "image": {
          "@type": "ImageObject",
          "url": "https://www.ecovastuspaces.com/images/kitchen-vastu-builder-flat-tricity.webp",
          "caption": "Premium kitchen in the South-East direction of a builder flat in Chandigarh — design concept photo",
          "width": 1280,
          "height": 720
        },
        "inLanguage": [
          "en",
          "hi"
        ],
        "url": "https://www.ecovastuspaces.com/blog/kitchen-vastu-builder-flats-chandigarh-tricity",
        "isPartOf": {
          "@id": "https://www.ecovastuspaces.com/blog#blog"
        },
        "about": {
          "@id": "https://www.ecovastuspaces.com/#business"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.ecovastuspaces.com/blog/kitchen-vastu-builder-flats-chandigarh-tricity#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Which is the best direction for a kitchen?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "As per Vastu, South-East is the best. North-West is considered the second good option."
            }
          },
          {
            "@type": "Question",
            "name": "Is a North-West kitchen fine?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, a North-West kitchen is considered fine. Just keep the stove in the South-East part, face the East side while cooking, and keep the sink away from the stove."
            }
          },
          {
            "@type": "Question",
            "name": "The kitchen in my builder flat is in the South-West. What should I do?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Do not worry, and do not do any unnecessary breakage. First confirm the actual direction with a compass, then correct the place of the stove, sink and fridge. The right advice can be given only after seeing the full map."
            }
          },
          {
            "@type": "Question",
            "name": "Can a kitchen's Vastu be improved without unnecessary breakage?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. The stove's place, distance from the sink, the fridge's wall, light colours, light and ventilation — with these items, the kitchen becomes much better without any unnecessary breakage."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ecovastuspaces.com/blog/kitchen-vastu-builder-flats-chandigarh-tricity#breadcrumb",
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
            "name": "Kitchen Vastu for Builder Flats in Chandigarh & Tricity",
            "item": "https://www.ecovastuspaces.com/blog/kitchen-vastu-builder-flats-chandigarh-tricity"
          }
        ]
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.ecovastuspaces.com/#business",
        "name": "EcoVastu Spaces",
        "url": "https://www.ecovastuspaces.com/",
        "telephone": "+91 77107 88800",
        "areaServed": [
          "Chandigarh",
          "Mohali",
          "Panchkula",
          "Zirakpur",
          "Punjab",
          "Haryana",
          "Himachal Pradesh"
        ]
      }
    ]
  }

};
export function pageMeta({ title, description, path, type = "website", image = HERO_IMAGE, imageAlt = "Illustrative neoclassical premium home exterior design concept in warm evening light", imageWidth = 1200, imageHeight = 800 }) {
  const url = SITE_URL + path;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: "EcoVastu Spaces", type,
      images: [{ url: image, width: imageWidth, height: imageHeight, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
