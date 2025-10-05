import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile({ username }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/bookings");
        setBookings(res.data.filter(b => b.user === username));
      } catch (e) {
        setError("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username]);

  return (
    <div style={{ padding: "24px", background: "#f5f7fb", minHeight: "100vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ marginTop: 0, color: "#111827" }}>Your Profile</h1>

        <section style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 16, boxShadow: "0 8px 20px rgba(2,6,23,0.06)", marginBottom: 20 }}>
          <h2 style={{ marginTop: 0, color: "#111827", fontSize: 18 }}>Account</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", rowGap: 8, columnGap: 12, color: "#374151" }}>
            <div style={{ fontWeight: 600 }}>Username</div>
            <div>{username || "-"}</div>
          </div>
        </section>

        <section style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 16, boxShadow: "0 8px 20px rgba(2,6,23,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h2 style={{ marginTop: 0, color: "#111827", fontSize: 18 }}>Your Bookings</h2>
            {loading && <span style={{ color: "#6b7280", fontSize: 14 }}>Loading...</span>}
            {error && <span style={{ color: "#b91c1c", fontSize: 14 }}>{error}</span>}
          </div>
          <div>
            {bookings.length === 0 && !loading ? (
              <p style={{ color: "#6b7280" }}>No bookings yet. Book a car to get started!</p>
            ) : (
              <ul style={{ listStyle: "none", padding: 0 }}>
                {bookings.map(b => (
                  <li key={b._id} style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr 1fr",
                    alignItems: "center",
                    border: "1px solid #e5e7eb",
                    borderRadius: 10,
                    padding: "12px 14px",
                    marginBottom: 10,
                    background: "#ffffff"
                  }}>
                    <div style={{ color: "#111827", fontWeight: 600 }}>{b.carName}</div>
                    <div style={{ color: "#374151" }}>{new Date(b.fromDate).toLocaleDateString()}</div>
                    <div style={{ color: "#374151" }}>{new Date(b.toDate).toLocaleDateString()}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Profile;


