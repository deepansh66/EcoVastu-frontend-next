"use client"
import { useState } from "react";
import { api } from "@/lib/api";
export default function ContactForm() {

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  }

  async function handleSubmit(e) {

  e.preventDefault();

  try {

    const data = await api("/api/contact", {

      method: "POST",

      body: JSON.stringify(formData)

    });

    alert(data.message);

    setFormData({

      name: "",

      email: "",

      phone: "",

      message: ""

    });

  }

  catch (err) {

    console.error(err);

    alert(err.message);

  }

}
  return (

    <div className="contact-right">

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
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

        <textarea
          rows={6}
          name="message"
          placeholder="Tell us about your project..."
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button disabled={loading}>

          {loading ? "Sending..." : "Send Message"}

        </button>

        {status === "success" && (
          <p className="success-message">
            Message sent successfully.
          </p>
        )}

        {status === "error" && (
          <p className="error-message">
            Failed to send enquiry.
          </p>
        )}

      </form>

    </div>

  );

}