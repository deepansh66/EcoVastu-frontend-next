import LoginForm from "@/components/auth/LoginForm";
import "@/styles/auth/Login.css";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Login | EcoVastu Spaces",
  description:
    "Login to access your EcoVastu Spaces account, appointments and consultation history.",
};

export default function LoginPage() {
  return (
    <section className="login-section">

      <div className="login-left">

        <h1>
          Welcome <span>Back</span>
        </h1>

        <p className="login-description">
          Access your personalized Vastu consultations,
          appointments, reports and premium guidance
          through your secure client portal.
        </p>

        <div className="login-features">

          <div className="login-feature">
            Secure Login
          </div>

          <div className="login-feature">
            Access Consultation History
          </div>

          <div className="login-feature">
            Personalized Dashboard
          </div>

        </div>

      </div>

      <LoginForm />

    </section>
  );
}