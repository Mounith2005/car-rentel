import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLogin({ onAdminLogin }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await axios.post("/admin/login", formData);
      setMessage(res.data.message);
      onAdminLogin(true);
      navigate("/admin");
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "grid", placeItems: "center", minHeight: "100vh", background: "#f5f7fb", padding: 16 }}>
      <div style={{ width: 360, background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 12, boxShadow: "0 8px 20px rgba(2,6,23,0.06)", padding: 20 }}>
        <h2 style={{ marginTop: 0, textAlign: "center", color: "#111827" }}>Admin Login</h2>
        {message && (
          <div style={{ marginBottom: 12, color: message.includes("successful") ? "#065f46" : "#b91c1c" }}>{message}</div>
        )}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input type="email" name="email" placeholder="Admin Email" value={formData.email} onChange={handleChange} required style={{ padding: 12, borderRadius: 10, border: "1px solid #e5e7eb" }} />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required style={{ padding: 12, borderRadius: 10, border: "1px solid #e5e7eb" }} />
          <button type="submit" disabled={loading} style={{ padding: 12, background: "#2563eb", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;


