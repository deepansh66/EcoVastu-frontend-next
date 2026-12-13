import RegisterForm from "@/components/auth/RegisterForm";
import "@/styles/auth/Register.css";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Register | EcoVastu Spaces",
  description:
    "Create your EcoVastu Spaces account to book appointments, manage consultations and receive personalized Vastu guidance.",
};

export default function RegisterPage() {
  return (
    <section className="register-section">

      <div className="register-left">

        <h1>
          Create Your <span>Account</span>
        </h1>

        <p className="register-description">
          Join EcoVastu Spaces to access premium consultations,
          appointment bookings, personalized guidance and
          detailed Vastu recommendations.
        </p>

        <div className="register-features">

          <div className="register-feature">
            Personalized Dashboard
          </div>

          <div className="register-feature">
            Easy Appointment Booking
          </div>

          <div className="register-feature">
            Secure Client Access
          </div>

        </div>

      </div>

      <RegisterForm />

    </section>
  );
}