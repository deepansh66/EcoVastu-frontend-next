"use client";
import { api } from "@/lib/api";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterForm() {

  const router = useRouter();

  const [loading,setLoading] = useState(false);

  const [otpSent,setOtpSent] = useState(false);

  const [otpVerified,setOtpVerified] = useState(false);

  const [otp,setOtp] = useState("");

  const [message,setMessage] = useState("");

  const [formData,setFormData] = useState({

    fullName:"",
    email:"",
    phone:"",
    password:"",
    confirmPassword:""

  });

  function handleChange(e){

    setFormData({

      ...formData,

      [e.target.name]:e.target.value

    });

  }

async function sendOTP() {

  try {

    const data = await api("/api/otp/send-otp", {

      method: "POST",

      body: JSON.stringify({
        phone: `+91${formData.phone}`
      })

    });

    alert(data.message);

    setOtpSent(true);

  }

  catch (err) {

    console.error(err);

    alert("OTP Failed");

  }

}

  async function verifyOTP() {

  try {

    const data = await api("/api/otp/verify-otp", {

      method: "POST",

      body: JSON.stringify({

        phone: `+91${formData.phone}`,

        otp

      })

    });

    alert(data.message);

    setOtpVerified(true);

  }

  catch (err) {

    console.error(err);

    alert("Invalid OTP");

  }

}

  async function handleSubmit(e) {

  e.preventDefault();

  if (!otpVerified) {

    alert("Please verify OTP first.");

    return;

  }

  if (formData.password !== formData.confirmPassword) {

    alert("Passwords do not match.");

    return;

  }

  try {

    const data = await api("/api/auth/register", {

      method: "POST",

      body: JSON.stringify(formData)

    });

    alert(data.message);

    router.push("/login");

  }

  catch (err) {

    console.error(err);

    alert(err.message);

  }

}
  return(

    <div className="register-right">

      <form

        className="register-form"

        onSubmit={handleSubmit}

      >

        <h2>

          Register Now

        </h2>

        <input

          name="fullName"

          placeholder="Full Name"

          value={formData.fullName}

          onChange={handleChange}

          required

        />

        <input

          type="email"

          name="email"

          placeholder="Email Address"

          value={formData.email}

          onChange={handleChange}

          required

        />

        <input

          name="phone"

          placeholder="Phone Number"

          value={formData.phone}

          onChange={handleChange}

          required

        />

        <button

          type="button"

          className="otp-btn"

          onClick={sendOTP}

        >

          Send OTP

        </button>

        {

          otpSent && (

            <>

              <input

                placeholder="Enter OTP"

                value={otp}

                onChange={(e)=>setOtp(e.target.value)}

              />

              <button

                type="button"

                className="otp-btn"

                onClick={verifyOTP}

              >

                Verify OTP

              </button>

            </>

          )

        }

        <input

          type="password"

          name="password"

          placeholder="Password"

          value={formData.password}

          onChange={handleChange}

          required

        />

        <input

          type="password"

          name="confirmPassword"

          placeholder="Confirm Password"

          value={formData.confirmPassword}

          onChange={handleChange}

          required

        />

        <button

          disabled={loading}

        >

          {

            loading

            ? "Creating Account..."

            : "Create Account"

          }

        </button>

        {

          message &&

          <p className="register-message">

            {message}

          </p>

        }

        <p className="register-footer">

          Already have an account?{" "}

          <Link

            href="/login"

            className="login-link"

          >

            Login

          </Link>

        </p>

      </form>

    </div>

  );

}