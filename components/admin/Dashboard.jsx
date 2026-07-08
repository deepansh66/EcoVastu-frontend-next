"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { api } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";

export default function Dashboard() {

  const router = useRouter();

  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }

    fetchAppointments();

  }, []);

  async function fetchAppointments() {

    try {

      const data = await api(
        "/api/admin/appointments"
      );

      setAppointments(data);

    }

    catch (err) {

      console.error(err);

      setError(
        "Unable to load appointments."
      );

    }

    finally {

      setLoading(false);

    }

  }

  if (loading) {

    return (

      <section className="admin-section">

        <h1>Loading Dashboard...</h1>

      </section>

    );

  }

  return (

    <section className="admin-section">

      <h1>Admin Dashboard</h1>

      <div className="admin-cards">

        <div className="admin-card">

          <h2>Total Appointments</h2>

          <p>{appointments.length}</p>

        </div>

      </div>

      {error && (

        <p className="admin-error">

          {error}

        </p>

      )}

      <div className="table-container">

        <table>

          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Phone</th>

              <th>Date</th>

              <th>Time</th>

              <th>Consultation</th>

            </tr>

          </thead>

          <tbody>

            {appointments.length === 0 ? (

              <tr>

                <td colSpan="6">

                  No appointments found.

                </td>

              </tr>

            ) : (

              appointments.map((item) => (

                <tr key={item._id}>

                  <td>{item.name}</td>

                  <td>{item.email}</td>

                  <td>{item.phone}</td>

                  <td>{item.date}</td>

                  <td>{item.time}</td>

                  <td>{item.consultationType}</td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </section>

  );

}