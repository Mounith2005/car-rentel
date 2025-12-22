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
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await axios.post("/signup", formData);
      setMessage(res.data.message || "Account created successfully!");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message || "Signup failed. Please try again.");
      } else {
        setError("Server not responding or network error");
      }
    } finally {
      setLoading(false);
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
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-hero">
          <div className="signup-hero-content">
            <h1>Create your account</h1>
            <p>Join thousands of travelers renting cars across Tamil Nadu</p>
            <div className="signup-hero-image">
              <img src="/image/xuv700-exterior-right-front-three-quarter-4.avif" alt="Car" />
            </div>
            <div className="signup-benefits">
              <div className="signup-benefit">
                <span>✓</span>
                <p>Instant booking confirmations</p>
              </div>
              <div className="signup-benefit">
                <span>✓</span>
                <p>Track all your rentals</p>
              </div>
              <div className="signup-benefit">
                <span>✓</span>
                <p>Exclusive member offers</p>
              </div>
            </div>
          </div>
        </div>

        <div className="signup-form-wrapper">
          <div className="signup-form-card">
            <div className="signup-form-header">
              <h2>Sign Up</h2>
              <p>Fill in your details to get started</p>
            </div>

            {message && (
              <div className="signup-message success">
                {message}
              </div>
            )}
            {error && (
              <div className="signup-message error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="signup-form">
              <div className="signup-form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+91 90000 00000"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  title="Enter 10 digit phone number"
                  required
                />
              </div>

              <div className="signup-form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                />
              </div>

              <button
                type="submit"
                className="btn primary signup-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div className="signup-divider">
              <span>or</span>
            </div>

            <div className="signup-google-section">
              <div id="googleSignUpBtn"></div>
            </div>

            <div className="signup-footer">
              <p>Already have an account? <a href="/login">Sign in</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
