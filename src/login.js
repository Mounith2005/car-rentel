import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/login", formData);
      alert(res.data.message);
      onLogin(res.data.username);
      navigate("/loginhome");
    } catch (err) {
      if (err.response && err.response.data) {
        alert(err.response.data.message);
      } else {
        alert("Server not responding or network error");
      }
    }
  };

  // Google Login
  useEffect(() => {
    /* global google */
    const handleGoogleResponse = async (response) => {
      try {
        const res = await axios.post("/google-login", {
          token: response.credential,
        });

        alert(res.data.message);
        onLogin(res.data.username);
        navigate(res.data.redirect || "/loginhome");
      } catch (err) {
        alert("Google login failed!");
      }
    };

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      google.accounts.id.initialize({
        client_id:
          "254740029614-73f6tiesagog82h5bll93d4b2l0hv21q.apps.googleusercontent.com",
        callback: handleGoogleResponse,
      });

      google.accounts.id.renderButton(
        document.getElementById("googleSignInDiv"),
        { theme: "outline", size: "large", width: "100%" }
      );
    };
  }, [navigate, onLogin]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        alignItems: "center",
        minHeight: "100vh",
        background: "radial-gradient(800px 400px at -10% -20%, rgba(59,130,246,0.25), transparent 60%), linear-gradient(135deg, #0b1220 0%, #0f172a 60%, #0b1220 100%)",
        padding: "16px",
        color: "#e2e8f0",
      }}
    >
      <style>{`
        .glass {
          backdrop-filter: blur(8px);
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .glow-btn { box-shadow: 0 10px 30px rgba(37,99,235,0.35); }
        .glow-btn:hover { box-shadow: 0 14px 40px rgba(37,99,235,0.45); transform: translateY(-1px); }
      `}</style>
      <div style={{ padding: "20px" }}>
        <h1 style={{ margin: 0, fontSize: "42px", lineHeight: 1.15 }}>
          Welcome back to <span style={{ color: "#93c5fd" }}>CarRent</span>
        </h1>
        <p style={{ color: "#94a3b8", marginTop: "8px" }}>Login to continue your booking journey.</p>
        <div className="glass" style={{ marginTop: "18px", borderRadius: "14px", overflow: "hidden" }}>
          <img src="/image/seltos-exterior-right-front-three-quarter-3.avif" alt="Car" style={{ width: "100%", maxWidth: 520, height: 260, objectFit: "cover", display: "block" }} />
        </div>
      </div>
      <div
        className="glass"
        style={{
          padding: "36px",
          borderRadius: "16px",
          width: "360px",
          justifySelf: "center",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            fontSize: "24px",
            fontWeight: "bold",
            color: "#e2e8f0",
          }}
        >
          Login
        </h2>

        {/* Email/Password Form */}
        <form
            style={{ display: "flex", flexDirection: "column" }}
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px",
              margin: "10px 0",
              border: "1px solid #1f2937",
              background: "#0f172a",
              color: "#e2e8f0",
              borderRadius: "10px",
              fontSize: "14px",
              outline: "none",
              transition: "box-shadow .2s ease",
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px",
              margin: "10px 0",
              border: "1px solid #1f2937",
              background: "#0f172a",
              color: "#e2e8f0",
              borderRadius: "10px",
              fontSize: "14px",
              outline: "none",
              transition: "box-shadow .2s ease",
            }}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              background: "linear-gradient(180deg,#2563eb,#1d4ed8)",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "transform .1s ease, background .2s ease",
            }}
            className="glow-btn"
          >
            Login
          </button>
        </form>

        <p style={{ margin: "15px 0", fontWeight: "bold", color: "#777" }}>
          OR
        </p>

        {/* Google Login Button */}
        <div
          id="googleSignInDiv"
          style={{ display: "flex", justifyContent: "center" }}
        ></div>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          Don’t have an account?{" "}
          <a href="/signup" style={{ color: "#93c5fd", fontWeight: "bold" }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
