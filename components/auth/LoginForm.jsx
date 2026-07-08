"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { saveToken } from "@/lib/auth";

export default function LoginForm() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({

    email: "",

    password: ""

  });

  function handleChange(e) {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  }

  async function handleSubmit(e) {

  e.preventDefault();

  setLoading(true);

  setStatus("");

  try {

    const data = await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    if (data.token) {
      saveToken(data.token);
    }

    if (data.user) {
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );
    }

    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    setStatus("success");

    router.push("/");

  }

  catch (err) {

    console.error(err);

    setStatus("error");

  }

  finally {

    setLoading(false);

  }

}
  return (
    <div className="login-right">
      <form
        className="login-form"
        onSubmit={handleSubmit}
      >
        <h2>
          Login
        </h2>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          disabled={loading}
        >
          {
            loading
              ? "Logging In..."
              : "Login"
          }
        </button>
        {
          status === "success" && (
            <p className="success-message">
              Login Successful
            </p>
          )
        }
        {
          status === "error" && (
            <p className="error-message">
              Invalid email or password
            </p>
          )
        }
        <p className="login-footer">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="register-link"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}