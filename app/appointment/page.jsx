import AppointmentForm from "@/components/appointment/AppointmentForm";
import "@/styles/appointment/Appointment.css";

export const metadata = {
  title: "Book Appointment | EcoVastu Spaces",
  description:
    "Book your Vastu consultation with EcoVastu Spaces. Online and offline consultation available.",
};

export default function AppointmentPage() {
  return (
    <section className="appointment-section">

      <div className="appointment-left">

        <h1>
          Book Your <span>Consultation</span>
        </h1>

        <p className="appointment-description">
          Schedule a personalized Vastu consultation
          for your home, office, commercial property,
          or new construction project.
          Receive practical guidance backed by years
          of experience.
        </p>

        <div className="appointment-features">

          <div className="feature-box">
            Personalized Guidance
          </div>

          <div className="feature-box">
            Online & Offline Consultation
          </div>

          <div className="feature-box">
            Trusted Vastu Solutions
          </div>

        </div>

      </div>

      <AppointmentForm />

    </section>
  );
}