import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Signup from "./signup";
import Home from "./home";
import Login from "./login";
import LoginHome from "./loginhome";
import Booking from "./booking";
import Contact from "./contact";
import AdminDashboard from "./AdminDashboard";
import Profile from "./profile";
import AdminLogin from "./adminLogin";
import AdminProfile from "./adminProfile";
import AdminSettings from "./AdminSettings";
import CarManagement from "./CarManagement";
import BookingManagement from "./BookingManagement";
import AnalyticsDashboard from "./AnalyticsDashboard";
import CarHealthPage from './pages/CarHealthPage';
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem("isAdmin") === "true");

  useEffect(() => {
    const savedUser = localStorage.getItem("username");
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogin = (username) => {
    setUser(username);
    localStorage.setItem("username", username);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("username");
    setIsAdmin(false);
    localStorage.removeItem("isAdmin");
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("isAdmin");
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className="navbar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 40px",
          background: "linear-gradient(90deg,rgb(16, 31, 59), #2a5298)",
          color: "#fff",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        }}
      >
        <div
          className="logo"
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            letterSpacing: "1px",
          }}
        >
          🚗 Car Rentals
        </div>
        <ul
          className="nav-links"
          style={{
            listStyle: "none",
            display: "flex",
            gap: "20px",
            fontSize: "16px",
          }}
        >
          {isAdmin ? (
            <>
              <li>
                <Link to="/admin" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Dashboard</Link>
              </li>
              <li>
                <Link to="/admin/cars" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Cars</Link>
              </li>
              <li>
                <Link to="/admin/bookings" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Bookings</Link>
              </li>
              <li>
                <Link to="/admin/analytics" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Analytics</Link>
              </li>
              
              <li>
                <Link to="/admin-profile" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Profile</Link>
              </li>
              <li>
                <Link to="/" onClick={handleAdminLogout} style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Logout</Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/"
                  style={{
                    color: "#fff",
                    textDecoration: "none",
                    transition: "0.3s",
                  }}
                >
                  Home
                </Link>
              </li>
              {user && (
                <li>
                  <Link
                    to="/profile"
                    style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}
                  >
                    Profile
                  </Link>
                </li>
              )}
              {!user && (
                <>
                  <li>
                    <Link to="/login" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Login</Link>
                  </li>
                  <li>
                    <Link to="/signup" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Signup</Link>
                  </li>
                </>
              )}
              <li>
                <Link to="/contact" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Contact</Link>
              </li>
              <li>
                <Link to="/admin-login" style={{ color: "#fff", textDecoration: "none", transition: "0.3s" }}>Admin Login</Link>
              </li>
            </>
          )}
        </ul>
      </nav>

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <LoginHome username={user} onLogout={handleLogout} />
            ) : (
              <Home />
            )
          }
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route
          path="/loginhome"
          element={<LoginHome username={user} onLogout={handleLogout} />}
        />
        <Route path="/Booking" element={<Booking username={user} />} />
        <Route
          path="/admin"
          element={isAdmin ? <AdminDashboard /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/cars"
          element={isAdmin ? <CarManagement /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/bookings"
          element={isAdmin ? <BookingManagement /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/analytics"
          element={isAdmin ? <AnalyticsDashboard /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin/settings"
          element={isAdmin ? <AdminSettings /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route
          path="/admin-profile"
          element={isAdmin ? <AdminProfile /> : <AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />}
        />
        <Route path="/admin-login" element={<AdminLogin onAdminLogin={(ok) => { if (ok) { setIsAdmin(true); localStorage.setItem("isAdmin", "true"); } }} />} />
        <Route path="/contact" element={<Contact />} />
        {user && <Route path="/profile" element={<Profile username={user} />} />}
        <Route path="/car-health/:carId" element={<CarHealthPage />} />
      </Routes>

      {/* Footer */}
      <footer
        style={{
          padding: "30px 20px",
          textAlign: "center",
          background: "linear-gradient(90deg,rgb(25, 48, 87), #1e3c72)",
          color: "#fff",
          marginTop: "40px",
          boxShadow: "0 -3px 6px rgba(0,0,0,0.2)",
        }}
      >
        <p style={{ marginBottom: "10px", fontSize: "15px" }}>
          © {new Date().getFullYear()} Car Rentals. All rights reserved.
        </p>
        <div style={{ marginTop: "10px" }}>
          <a
            href="/privacy"
            style={{
              color: "#fff",
              margin: "0 12px",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Privacy
          </a>
          <a
            href="/terms"
            style={{
              color: "#fff",
              margin: "0 12px",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Terms
          </a>
          <a
            href="/contact"
            style={{
              color: "#fff",
              margin: "0 12px",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Contact
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
