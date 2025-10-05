import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/signup", formData);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      if (err.response && err.response.data) {
        alert(err.response.data.message);
      } else {
        alert("Server not responding or network error");
      }
    }
  };

  // Google Sign-In (moved callback inside)
  useEffect(() => {
    /* global google */
   const handleGoogleResponse = async (response) => {
  try {
    const res = await axios.post("/google-signup", {
      token: response.credential,
    });

    if (res.data.exists) {
      alert("User already exists. Please login.");
      navigate("/login");
      return;
    }

    // Ask user to set password
    const password = prompt("Set a password for your account:");

    // Send to backend to create user
    const createRes = await axios.post("/create-google-user", {
      ...res.data.user,
      password,
    });

    alert(createRes.data.message);
    navigate("/login");
  } catch (err) {
    alert("Google signup failed!");
  }
};


    if (window.google) {
      google.accounts.id.initialize({
        client_id:
          "254740029614-73f6tiesagog82h5bll93d4b2l0hv21q.apps.googleusercontent.com", // your Google client id
        callback: handleGoogleResponse,
      });

      google.accounts.id.renderButton(
        document.getElementById("googleSignUpBtn"),
        { theme: "filled_blue", size: "large", width: "100%" }
      );
    }
  }, [navigate]);

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      alignItems: "center",
      minHeight: "100vh",
      background: "radial-gradient(800px 400px at 110% -20%, rgba(34,197,94,0.22), transparent 60%), linear-gradient(135deg, #0b1220 0%, #0f172a 60%, #0b1220 100%)",
      color: "#e2e8f0",
      padding: "16px"
    }}>
      <style>{`
        .glass { backdrop-filter: blur(8px); background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); }
        .glow-btn { box-shadow: 0 10px 30px rgba(34,197,94,0.35); }
        .glow-btn:hover { box-shadow: 0 14px 40px rgba(34,197,94,0.45); transform: translateY(-1px); }
      `}</style>
      <div style={{ padding: "20px" }}>
        <h1 style={{ margin: 0, fontSize: "42px", lineHeight: 1.15 }}>Create your <span style={{ color: "#86efac" }}>CarRent</span> account</h1>
        <p style={{ color: "#94a3b8", marginTop: 8 }}>Book faster, track rentals, and get exclusive offers.</p>
        <div className="glass" style={{ marginTop: 18, borderRadius: 14, overflow: "hidden", maxWidth: 520 }}>
          <img src="/image/xuv700-exterior-right-front-three-quarter-4.avif" alt="Car" style={{ width: "100%", height: 260, objectFit: "cover", display: "block" }} />
        </div>
      </div>
      <div className="glass" style={{
        maxWidth: "420px",
        margin: "40px auto",
        padding: "24px",
        borderRadius: "14px",
      }}>
      <h2 style={{ textAlign: "center", marginTop: 0, color: "#e2e8f0" }}>Signup</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
          style={{ padding: "12px", borderRadius: "10px", border: "1px solid #1f2937", background: "#0f172a", color: "#e2e8f0" }}
        />
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
          style={{ padding: "12px", borderRadius: "10px", border: "1px solid #1f2937", background: "#0f172a", color: "#e2e8f0" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ padding: "12px", borderRadius: "10px", border: "1px solid #1f2937", background: "#0f172a", color: "#e2e8f0" }}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          title="Enter 10 digit phone number"
          required
          style={{ padding: "12px", borderRadius: "10px", border: "1px solid #1f2937", background: "#0f172a", color: "#e2e8f0" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{ padding: "12px", borderRadius: "10px", border: "1px solid #1f2937", background: "#0f172a", color: "#e2e8f0" }}
        />
        <button
          type="submit"
          style={{
            padding: "12px",
            background: "linear-gradient(180deg,#22c55e,#16a34a)",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            fontWeight: 700,
          }}
          className="glow-btn"
        >
          Signup
        </button>
      </form>

      {/* Divider */}
      <div
        style={{
          margin: "20px 0",
          textAlign: "center",
          borderBottom: "1px solid #ccc",
          lineHeight: "0.1em",
        }}
      >
        <span style={{ background: "#fff", padding: "0 10px" }}>or</span>
      </div>

      {/* Google Signup Button */}
      <div
        id="googleSignUpBtn"
        style={{ display: "flex", justifyContent: "center", marginTop: "12px" }}
      ></div>
    </div>
    </div>
  );
}

export default Signup;
