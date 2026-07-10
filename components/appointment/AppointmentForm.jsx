"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { loadRazorpay } from "@/lib/razorpay";

export default function AppointmentForm() {

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    consultationType: "Basic",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handlePayment() {

    setLoading(true);
    setStatus("");

    try {

      await loadRazorpay();

      // Create Razorpay Order
      const order = await api(
        "/api/payment/create-order",
        {
          method: "POST",
          body: JSON.stringify({
            amount: 1000,
          }),
        }
      );

      const razorpay = new window.Razorpay({

        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,

        amount: order.amount,

        currency: order.currency,

        order_id: order.id,

        name: "EcoVastu Spaces",

        description: "Appointment Booking",

        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },

        theme: {
          color: "#C9A96E",
        },

        handler: async function (response) {

          try {

            await api(
              "/api/payment/verify",
              {
                method: "POST",
                body: JSON.stringify({
                  ...response,
                  appointment: formData,
                }),
              }
            );

            setStatus("success");

            setFormData({
              name: "",
              email: "",
              phone: "",
              date: "",
              time: "",
              consultationType: "Basic",
            });

          }

          catch (err) {

            console.error(err);

            setStatus("error");

          }

        },

      });

      razorpay.open();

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

    <div className="appointment-right">

      <form
        className="appointment-form"
        onSubmit={(e) => e.preventDefault()}
      >

        <h2>Book Appointment</h2>

        <input
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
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

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <select
          name="consultationType"
          value={formData.consultationType}
          onChange={handleChange}
        >

          <option value="Basic">
            Basic Consultation
          </option>

          <option value="Detailed">
            Detailed Consultation
          </option>

        </select>

        <button
          type="button"
          onClick={handlePayment}
          disabled={loading}
        >

          {loading
            ? "Processing..."
            : "Proceed to Payment"}

        </button>

        {status === "success" && (

          <p className="success-message">
            Appointment booked successfully.
          </p>

        )}

        {status === "error" && (

          <p className="error-message">
            Something went wrong.
          </p>

        )}

      </form>

    </div>

  );

}