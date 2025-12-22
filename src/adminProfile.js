import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

function AdminProfile() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", avatar: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    let isActive = true;
    setLoading(true);
    axios
      .get("/api/admin/profile")
      .then((res) => {
        if (!isActive) return;
        const { name, email, phone, avatar } = res.data || {};
        setFormData({ name: name || "", email: email || "", phone: phone || "", avatar: avatar || "" });
      })
      .catch(() => {
        if (!isActive) return;
        setError();
      })
      .finally(() => {
        if (!isActive) return;
        setLoading(false);
      });
    return () => {
      isActive = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await axios.put("/api/admin/profile", formData);
      setMessage(res.data?.message || "Profile updated");
      if (res.data?.admin) {
        const { name, email, phone, avatar } = res.data.admin;
        setFormData({ name: name || "", email: email || "", phone: phone || "", avatar: avatar || "" });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const onPickFile = () => fileInputRef.current?.click();

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        setFormData((prev) => ({ ...prev, avatar: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="admin-profile-page">
      <div className="admin-profile-shell">
        <section className="admin-profile-hero">
          <div>
            <p className="eyebrow">Account Settings</p>
            <h1>Admin Profile</h1>
            <p className="subhead">
              Manage your administrator account details and preferences.
            </p>
          </div>
        </section>

        {loading ? (
          <div className="admin-profile-loading">
            <p>Loading profile...</p>
          </div>
        ) : (
          <>
            {/* Profile Info Card */}
            <section className="admin-profile-info-card">
              <div className="admin-profile-avatar-section">
                <div className="admin-profile-avatar-wrapper">
                  {formData.avatar ? (
                    <img src={formData.avatar} alt="Avatar" className="admin-profile-avatar" />
                  ) : (
                    <div className="admin-profile-avatar-placeholder">
                      <span>{formData.name ? formData.name.charAt(0).toUpperCase() : "A"}</span>
                    </div>
                  )}
                </div>
                <div className="admin-profile-avatar-actions">
                  <button type="button" className="btn tertiary" onClick={onPickFile}>
                    Upload Photo
                  </button>
                  {formData.avatar && (
                    <button 
                      type="button" 
                      className="btn danger" 
                      onClick={() => setFormData((p) => ({ ...p, avatar: "" }))}
                    >
                      Remove
                    </button>
                  )}
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={onFileChange} style={{ display: "none" }} />
                </div>
              </div>

              <div className="admin-profile-role-badge">
                <span className="pill">Administrator</span>
                <p>Full system access and management privileges</p>
              </div>
            </section>

            {/* Profile Form */}
            <section className="admin-profile-form-card">
              <div className="admin-profile-form-header">
                <h2>Profile Information</h2>
                <p>Update your personal details and contact information</p>
              </div>

              {message && (
                <div className="admin-profile-message success">
                  {message}
                </div>
              )}
              {error && (
                <div className="admin-profile-message error">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="admin-profile-form">
                <div className="admin-profile-form-grid">
                  <div className="admin-profile-form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="admin-profile-form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="admin@carrentals.in"
                      required
                    />
                  </div>

                  <div className="admin-profile-form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 90000 00000"
                    />
                  </div>
                </div>

                <div className="admin-profile-form-actions">
                  <button
                    type="submit"
                    className="btn primary"
                    disabled={saving}
                  >
                    {saving ? "Saving Changes..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </section>

            {/* Account Security Info */}
            <section className="admin-profile-security-card">
              <div className="admin-profile-security-header">
                <h2>Account Security</h2>
                <p>Manage your account security settings</p>
              </div>
              <div className="admin-profile-security-info">
                <div className="admin-security-item">
                  <div>
                    <h3>Password</h3>
                    <p>Last changed: Recently</p>
                  </div>
                  <button className="btn secondary" disabled>
                    Change Password
                  </button>
                </div>
                <div className="admin-security-item">
                  <div>
                    <h3>Two-Factor Authentication</h3>
                    <p>Add an extra layer of security to your account</p>
                  </div>
                  <button className="btn secondary" disabled>
                    Enable 2FA
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminProfile;


