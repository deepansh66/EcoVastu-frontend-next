import ContactForm from "@/components/contact/ContactForm";
import "@/styles/contact/Contact.css";

export const metadata = {
  title: "Contact EcoVastu Spaces",
  description:
    "Contact EcoVastu Spaces for Vastu consultation, architecture and interior guidance.",
};

export default function ContactPage() {
  return (
    <section className="contact-section">

      <div className="contact-top">

        <h1 className="contact-title">
          Let's Build a
          <span> Better Space</span>
        </h1>

        <p className="contact-description">
          Whether you are planning a new home,
          redesigning an office, or seeking
          Vastu guidance for an existing space —
          we begin by understanding your vision.
        </p>

      </div>

      <div className="contact-grid">

        <div className="contact-left">

          <div className="contact-card">
            <h3>WhatsApp</h3>
            <p>+91 77107 88800</p>
          </div>

          <div className="contact-card">
            <h3>Email</h3>
            <p>ecovastuspaces@gmail.com</p>
          </div>

          <div className="contact-card">
            <h3>Consultation Hours</h3>
            <p>
              Monday — Saturday
              <br />
              10:00 AM — 7:00 PM
            </p>
          </div>

        </div>

        <ContactForm />

      </div>

    </section>
  );
}