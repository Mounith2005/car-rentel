import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [cars, setCars] = useState([]);

  const thStyle = {
    textAlign: "left",
    padding: "12px 14px",
    background: "#f3f4f6",
    color: "#374151",
    borderBottom: "1px solid #e5e7eb",
    fontWeight: 600,
    fontSize: "14px",
    position: "sticky",
    top: 0,
    zIndex: 1,
  };

  const tdStyle = {
    padding: "12px 14px",
    color: "#1f2937",
    borderBottom: "1px solid #f3f4f6",
    fontSize: "14px",
    verticalAlign: "top",
  };

  useEffect(() => {
    // Fetch users
    axios.get("/api/admin/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));

    // Fetch cars
    axios.get("/api/admin/cars")
      .then(res => setCars(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "24px", background: "#f5f7fb", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h1 style={{ margin: 0, marginBottom: "16px", color: "#1f2937" }}>Admin Dashboard</h1>
        <p style={{ marginTop: 0, marginBottom: "24px", color: "#6b7280" }}>Overview of users and cars</p>

        <div style={{ display: "grid", gap: "24px" }}>
          <section style={{ background: "#ffffff", borderRadius: "12px", boxShadow: "0 6px 18px rgba(0,0,0,0.06)", padding: "20px" }}>
            <h2 style={{ marginTop: 0, color: "#111827", fontSize: "20px" }}>Users</h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
                <thead>
                  <tr>
                    <th style={thStyle}>ID</th>
                    <th style={thStyle}>Name</th>
                    <th style={thStyle}>Username</th>
                    <th style={thStyle}>Email</th>
                    <th style={thStyle}>Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, idx) => (
                    <tr key={u._id} style={{ background: idx % 2 === 0 ? "#ffffff" : "#f9fafb" }}>
                      <td style={tdStyle}>{u._id}</td>
                      <td style={tdStyle}>{u.fullName}</td>
                      <td style={tdStyle}>{u.username}</td>
                      <td style={tdStyle}>{u.email}</td>
                      <td style={tdStyle}>{u.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section style={{ background: "#ffffff", borderRadius: "12px", boxShadow: "0 6px 18px rgba(0,0,0,0.06)", padding: "20px" }}>
            <h2 style={{ marginTop: 0, color: "#111827", fontSize: "20px" }}>Cars</h2>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
                <thead>
                  <tr>
                    <th style={thStyle}>ID</th>
                    <th style={thStyle}>Name</th>
                    <th style={thStyle}>Rent</th>
                    <th style={thStyle}>Top Speed</th>
                    <th style={thStyle}>Mileage</th>
                    <th style={thStyle}>Seater</th>
                    <th style={thStyle}>Image</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map((c, idx) => (
                    <tr key={c._id} style={{ background: idx % 2 === 0 ? "#ffffff" : "#f9fafb" }}>
                      <td style={tdStyle}>{c._id}</td>
                      <td style={tdStyle}>{c.name}</td>
                      <td style={tdStyle}>{c.rent}</td>
                      <td style={tdStyle}>{c.topSpeed}</td>
                      <td style={tdStyle}>{c.mileage}</td>
                      <td style={tdStyle}>{c.seater}</td>
                      <td style={tdStyle}>{c.image ? <img src={c.image} alt={c.name} style={{ width: "72px", height: "48px", objectFit: "cover", borderRadius: "6px" }} /> : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
