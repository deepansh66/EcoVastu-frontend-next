import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy | EcoVastu Spaces",
  description: "How EcoVastu Spaces uses website analytics and the details you send on WhatsApp or by phone. No sale of personal details.",
  path: "/privacy",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ecovastuspaces.com/privacy#webpage",
      url: "https://www.ecovastuspaces.com/privacy",
      name: "Privacy | EcoVastu Spaces",
      isPartOf: { "@id": "https://www.ecovastuspaces.com/#website" },
      about: { "@id": "https://www.ecovastuspaces.com/#business" },
      inLanguage: ["en", "hi"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.ecovastuspaces.com/" },
        { "@type": "ListItem", position: 2, name: "Privacy", item: "https://www.ecovastuspaces.com/privacy" },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section>
        <div className="wrap">
          <p className="kicker" data-en="Privacy" data-hi="Privacy">Privacy</p>
          <h1 data-en="Your details stay with us." data-hi="Aapki details hamare paas hi rehti hain.">Your details stay with us.</h1>
          <p data-en="When you call or WhatsApp EcoVastu Spaces, we use your name, phone number, map and photos only to answer you and do the consultation you asked for. We do not sell your details." data-hi="Jab aap EcoVastu Spaces ko call ya WhatsApp karte hain, aapka naam, phone number, map aur photos sirf aapko answer dene aur aapki mangi hui consultation ke liye use hote hain. Aapki details bechi nahi jaati.">When you call or WhatsApp EcoVastu Spaces, we use your name, phone number, map and photos only to answer you and do the consultation you asked for. We do not sell your details.</p>
          <h2 data-en="Website analytics" data-hi="Website analytics">Website analytics</h2>
          <p data-en="This website uses Google Analytics to understand, in total numbers, which pages people read. It helps us improve the website. Google may set cookies for this measurement." data-hi="Ye website Google Analytics use karti hai taaki kul numbers se understanding mile ki log kaun se pages padhte hain. Isse website behtar banti hai. Is measurement ke liye Google cookies laga sakta hai.">This website uses Google Analytics to understand, in total numbers, which pages people read. It helps us improve the website. Google may set cookies for this measurement.</p>
          <h2 data-en="Photos on this website" data-hi="Is website ki photos">Photos on this website</h2>
          <p data-en="Photos on this website are illustrative design concepts unless a real project is named. Client names, photos and addresses are shared only with permission." data-hi="Is website ki photos design idea dikhane ke liye hain, jab tak kisi actual project ka naam na likha ho. Client ka naam, photo aur address sirf permission se share hota hai.">Photos on this website are illustrative design concepts unless a real project is named. Client names, photos and addresses are shared only with permission.</p>
          <h2 data-en="Questions" data-hi="Question">Questions</h2>
          <p><span data-en="For any privacy question, call or WhatsApp " data-hi="Privacy ka koi question ho to call ya WhatsApp karein ">For any privacy question, call or WhatsApp </span><a href="tel:+917710788800">+91 77107 88800</a>.</p>
          <p data-en="Last updated: 13 December 2026" data-hi="Last updated: 13 December 2026">Last updated: 13 December 2026</p>
        </div>
      </section>
    </>
  );
}
