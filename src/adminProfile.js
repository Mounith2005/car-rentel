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
    <div style={{ padding: "24px", background: "#f5f7fb", minHeight: "100vh" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ marginTop: 0, color: "#111827" }}>Admin Profile</h1>

        <section style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 16, boxShadow: "0 8px 20px rgba(2,6,23,0.06)" }}>
          {loading ? (
            <div style={{ color: "#6b7280" }}>Loading...</div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
              {message && <div style={{ color: "#065f46" }}>{message}</div>}
              {error && <div style={{ color: "#b91c1c" }}>{error}</div>}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 12, alignItems: "center" }}>
                <label style={{ fontWeight: 600, color: "#374151" }}>Role</label>
                <div>Administrator</div>

                <label style={{ fontWeight: 600, color: "#374151" }}>Photo</label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", overflow: "hidden", background: "#f3f4f6", border: "1px solid #e5e7eb" }}>
                    {formData.avatar ? (
                      <img src={formData.avatar} alt="Avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", color: "#9ca3af", fontSize: 12 }}>No photo</div>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" onClick={onPickFile} style={{ padding: "8px 12px", background: "#111827", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Upload</button>
                    {formData.avatar && (
                      <button type="button" onClick={() => setFormData((p) => ({ ...p, avatar: "" }))} style={{ padding: "8px 12px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>Remove</button>
                    )}
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={onFileChange} style={{ display: "none" }} />
                </div>

                <label htmlFor="name" style={{ fontWeight: 600, color: "#374151" }}>Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Mounith D"
                  style={{ padding: 10, borderRadius: 10, border: "1px solid #e5e7eb" }}
                  required
                />

                <label htmlFor="email" style={{ fontWeight: 600, color: "#374151" }}>Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="mounithd7@gmail.com"
                  style={{ padding: 10, borderRadius: 10, border: "1px solid #e5e7eb" }}
                  required
                />

                <label htmlFor="phone" style={{ fontWeight: 600, color: "#374151" }}>Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="6383835739"
                  style={{ padding: 10, borderRadius: 10, border: "1px solid #e5e7eb" }}
                />
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
                <button
                  type="submit"
                  disabled={saving}
                  style={{ padding: 12, background: "#2563eb", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export default AdminProfile;


